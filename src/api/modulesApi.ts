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

/**
 * Dane odtwarzacza. Kto ma postęp, dostaje swoją wersję (także po ukończeniu –
 * powtórka idzie na tej samej wersji). Nowy start = aktualna wersja live.
 */
export async function fetchModulePlayback(moduleId: string): Promise<ModulePlayback | null> {
  const { data: auth } = await supabase.auth.getSession();
  const userId = auth.session?.user.id ?? '';

  const [moduleRes, progressRes] = await Promise.all([
    supabase
      .from('modules')
      .select('id, title, live_version_id')
      .eq('id', moduleId)
      .maybeSingle(),
    // Filtr po użytkowniku: admin widzi przez RLS postęp wszystkich (maybeSingle by się wywaliło).
    supabase
      .from('module_progress')
      .select('*')
      .eq('module_id', moduleId)
      .eq('user_id', userId)
      .maybeSingle(),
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
