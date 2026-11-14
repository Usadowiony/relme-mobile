import { supabase } from './supabase';
import type {
  Module,
  ModuleFlowData,
  ModuleProgress,
  ModuleVersion,
  ModuleView,
} from '../types/modules.types';

// ─────────────────────────────────────────────────────────────
// Moduły — API użytkownika (mobilka)
//
// RLS: zalogowany widzi tylko moduły z live_version_id, wersję live
// oraz wersję, na której ma zapisany postęp (nawet gdy opublikowano nowszą).
// Postęp: jeden wiersz na (user_id, module_id) → upsert.
// ─────────────────────────────────────────────────────────────

export type ModuleStatus =
  | { kind: 'new'; totalViews: number }
  | { kind: 'in-progress'; currentIndex: number; totalViews: number }
  | { kind: 'completed' };

export type ModuleListEntry = Pick<Module, 'id' | 'title' | 'description'> & {
  status: ModuleStatus;
};

export type ModulePlayback = {
  module: Pick<Module, 'id' | 'title'>;
  versionId: string;
  views: ModuleView[];
  progress: ModuleProgress | null;
};

type VersionRow = Pick<ModuleVersion, 'id' | 'flow_data'>;

function viewsOf(flow: ModuleFlowData | null | undefined): ModuleView[] {
  return Array.isArray(flow?.views) ? flow.views : [];
}

/** Indeks widoku o danym id; nieznane id (nie powinno się zdarzyć – wersje są niezmienne) = 0. */
export function viewIndexOf(views: ModuleView[], viewId: string | null | undefined): number {
  const index = views.findIndex((v) => v.id === viewId);
  return index < 0 ? 0 : index;
}

function statusOf(progress: ModuleProgress | undefined, views: ModuleView[]): ModuleStatus {
  if (!progress) return { kind: 'new', totalViews: views.length };
  if (progress.completed_at) return { kind: 'completed' };
  return {
    kind: 'in-progress',
    currentIndex: viewIndexOf(views, progress.current_node_id),
    totalViews: views.length,
  };
}

/** Lista opublikowanych modułów ze statusem zalogowanego użytkownika. */
export async function fetchModuleList(): Promise<ModuleListEntry[]> {
  const [modulesRes, progressRes] = await Promise.all([
    supabase
      .from('modules')
      .select('id, title, description, live_version_id')
      .not('live_version_id', 'is', null)
      .order('created_at', { ascending: true }),
    supabase.from('module_progress').select('*'),
  ]);

  if (modulesRes.error) throw modulesRes.error;
  if (progressRes.error) throw progressRes.error;

  const modules = modulesRes.data as Pick<Module, 'id' | 'title' | 'description' | 'live_version_id'>[];
  const progressByModule = new Map(
    (progressRes.data as ModuleProgress[]).map((p) => [p.module_id, p]),
  );

  // Wersja, którą pokazujemy w statusie: ta z postępu, a bez postępu – live.
  const versionIdFor = (m: (typeof modules)[number]) =>
    progressByModule.get(m.id)?.module_version_id ?? m.live_version_id!;

  const versionIds = [...new Set(modules.map(versionIdFor))];
  const versionsById = new Map<string, VersionRow>();

  if (versionIds.length > 0) {
    const { data, error } = await supabase
      .from('module_versions')
      .select('id, flow_data')
      .in('id', versionIds);
    if (error) throw error;
    for (const v of data as VersionRow[]) versionsById.set(v.id, v);
  }

  return modules.map((m) => {
    const views = viewsOf(versionsById.get(versionIdFor(m))?.flow_data);
    return {
      id: m.id,
      title: m.title,
      description: m.description,
      status: statusOf(progressByModule.get(m.id), views),
    };
  });
}

/**
 * Dane odtwarzacza. Kto ma postęp, dostaje swoją wersję (także po ukończeniu –
 * powtórka idzie na tej samej wersji). Nowy start = aktualna wersja live.
 */
export async function fetchModulePlayback(moduleId: string): Promise<ModulePlayback | null> {
  const [moduleRes, progressRes] = await Promise.all([
    supabase
      .from('modules')
      .select('id, title, live_version_id')
      .eq('id', moduleId)
      .maybeSingle(),
    supabase.from('module_progress').select('*').eq('module_id', moduleId).maybeSingle(),
  ]);

  if (moduleRes.error) throw moduleRes.error;
  if (progressRes.error) throw progressRes.error;
  if (!moduleRes.data) return null;

  const module = moduleRes.data as Pick<Module, 'id' | 'title' | 'live_version_id'>;
  const progress = (progressRes.data as ModuleProgress | null) ?? null;
  const versionId = progress?.module_version_id ?? module.live_version_id;
  if (!versionId) return null;

  const { data, error } = await supabase
    .from('module_versions')
    .select('id, flow_data')
    .eq('id', versionId)
    .maybeSingle();
  if (error) throw error;
  if (!data) return null;

  return {
    module: { id: module.id, title: module.title },
    versionId,
    views: viewsOf((data as VersionRow).flow_data),
    progress,
  };
}

/** Zapis postępu (upsert po user_id + module_id). */
export async function saveModuleProgress(params: {
  userId: string;
  moduleId: string;
  versionId: string;
  currentViewId: string;
  completed?: boolean;
}): Promise<void> {
  const now = new Date().toISOString();
  const { error } = await supabase.from('module_progress').upsert(
    {
      user_id: params.userId,
      module_id: params.moduleId,
      module_version_id: params.versionId,
      current_node_id: params.currentViewId,
      completed_at: params.completed ? now : null,
      updated_at: now,
    },
    { onConflict: 'user_id,module_id' },
  );
  if (error) throw error;
}
