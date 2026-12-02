import { supabase } from './supabase';
import { viewIndexOf } from './modulesApi';
import type { Module, ModuleFlowData, ModuleProgress, ModuleView } from '../types/modules.types';
import type { ModuleKind, PathChapter, PathEdge, PathNode } from '../types/paths.types';

// ─────────────────────────────────────────────────────────────
// Ścieżka użytkownika (T7) – dane planszy.
// Użytkownik ma jedną ścieżkę (user_paths); aplikacja czyta OPUBLIKOWANY
// układ (paths.layout). Stan modułów liczy utils/pathBoard.ts z postępu.
// ─────────────────────────────────────────────────────────────

export type PathModuleInfo = {
  id: string;
  title: string;
  description: string | null;
  kind: ModuleKind;
  /** Liczba widoków w wersji, którą użytkownik przechodzi (lub w live). */
  totalViews: number;
};

export type PathModuleProgress = {
  completed: boolean;
  /** Indeks bieżącego widoku (0…totalViews-1). */
  currentIndex: number;
  updatedAt: string;
};

export type PathBoardData = {
  path: { id: string; slug: string; name: string };
  chapters: PathChapter[];
  modules: Record<string, PathModuleInfo>;
  progress: Record<string, PathModuleProgress>;
};

const KINDS: ModuleKind[] = ['lesson', 'knowledge', 'exercise'];

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

/** Układ z bazy czytany ostrożnie: pomijamy węzły bez widocznego modułu i krawędzie do nich. */
function readChapters(raw: unknown, visibleModules: Set<string>): PathChapter[] {
  const chapters = isRecord(raw) && Array.isArray(raw.chapters) ? raw.chapters : [];
  return chapters.filter(isRecord).map((ch, index) => {
    const nodes: PathNode[] = (Array.isArray(ch.nodes) ? ch.nodes : []).filter(isRecord).flatMap((n) =>
      typeof n.id === 'string' &&
      typeof n.module_id === 'string' &&
      visibleModules.has(n.module_id) &&
      typeof n.row === 'number' &&
      typeof n.col === 'number'
        ? [{ id: n.id, module_id: n.module_id, row: n.row, col: n.col }]
        : [],
    );
    const ids = new Set(nodes.map((n) => n.id));
    const edges: PathEdge[] = (Array.isArray(ch.edges) ? ch.edges : []).filter(isRecord).flatMap((e) =>
      typeof e.from === 'string' && typeof e.to === 'string' && ids.has(e.from) && ids.has(e.to)
        ? [{ from: e.from, to: e.to }]
        : [],
    );
    const maxRow = nodes.reduce((m, n) => Math.max(m, n.row), 0);
    return {
      id: typeof ch.id === 'string' ? ch.id : `chapter-${index}`,
      title: typeof ch.title === 'string' ? ch.title : '',
      rows: Math.max(typeof ch.rows === 'number' ? ch.rows : 1, maxRow + 1),
      nodes,
      edges,
    };
  });
}

function moduleIdsOf(raw: unknown): string[] {
  if (!isRecord(raw) || !Array.isArray(raw.chapters)) return [];
  const ids = new Set<string>();
  for (const ch of raw.chapters) {
    if (!isRecord(ch) || !Array.isArray(ch.nodes)) continue;
    for (const n of ch.nodes) if (isRecord(n) && typeof n.module_id === 'string') ids.add(n.module_id);
  }
  return [...ids];
}

function viewsOf(flow: ModuleFlowData | null | undefined): ModuleView[] {
  return Array.isArray(flow?.views) ? flow.views : [];
}

/** Plansza ścieżki zalogowanego użytkownika. null = użytkownik nie ma jeszcze przypisanej ścieżki. */
export async function fetchMyPathBoard(userId: string): Promise<PathBoardData | null> {
  const { data: assignment, error: assignmentError } = await supabase
    .from('user_paths')
    .select('path_id')
    .eq('user_id', userId)
    .maybeSingle();
  if (assignmentError) throw assignmentError;
  if (!assignment) return null;

  const { data: path, error: pathError } = await supabase
    .from('paths')
    .select('id, slug, name, layout')
    .eq('id', assignment.path_id)
    .single();
  if (pathError) throw pathError;

  const moduleIds = moduleIdsOf(path.layout);
  if (moduleIds.length === 0) {
    return { path: { id: path.id, slug: path.slug, name: path.name }, chapters: [], modules: {}, progress: {} };
  }

  const [modulesRes, progressRes] = await Promise.all([
    supabase
      .from('modules')
      .select('id, title, description, kind, live_version_id')
      .in('id', moduleIds),
    // Filtr po użytkowniku jest konieczny: admin widzi przez RLS postęp wszystkich.
    supabase.from('module_progress').select('*').eq('user_id', userId).in('module_id', moduleIds),
  ]);
  if (modulesRes.error) throw modulesRes.error;
  if (progressRes.error) throw progressRes.error;

  type ModuleRow = Pick<Module, 'id' | 'title' | 'description' | 'kind' | 'live_version_id'>;
  const moduleRows = modulesRes.data as ModuleRow[];
  const progressByModule = new Map((progressRes.data as ModuleProgress[]).map((p) => [p.module_id, p]));

  // Wersja do policzenia widoków: ta z postępu, a bez postępu – live.
  const versionIdFor = (m: ModuleRow) => progressByModule.get(m.id)?.module_version_id ?? m.live_version_id;
  const versionIds = [...new Set(moduleRows.map(versionIdFor).filter((id): id is string => !!id))];
  const viewsByVersion = new Map<string, ModuleView[]>();
  if (versionIds.length > 0) {
    const { data, error } = await supabase.from('module_versions').select('id, flow_data').in('id', versionIds);
    if (error) throw error;
    for (const v of data as { id: string; flow_data: ModuleFlowData }[]) viewsByVersion.set(v.id, viewsOf(v.flow_data));
  }

  const modules: Record<string, PathModuleInfo> = {};
  const progress: Record<string, PathModuleProgress> = {};
  for (const m of moduleRows) {
    const versionId = versionIdFor(m);
    const views = (versionId && viewsByVersion.get(versionId)) || [];
    modules[m.id] = {
      id: m.id,
      title: m.title,
      description: m.description,
      kind: KINDS.includes(m.kind) ? m.kind : 'lesson',
      totalViews: views.length,
    };
    const p = progressByModule.get(m.id);
    if (p) {
      progress[m.id] = {
        completed: !!p.completed_at,
        currentIndex: viewIndexOf(views, p.current_node_id),
        updatedAt: p.updated_at,
      };
    }
  }

  return {
    path: { id: path.id, slug: path.slug, name: path.name },
    chapters: readChapters(path.layout, new Set(Object.keys(modules))),
    modules,
    progress,
  };
}
