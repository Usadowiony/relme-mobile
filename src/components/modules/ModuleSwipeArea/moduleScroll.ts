import { createContext, useContext } from 'react';

// ─────────────────────────────────────────────────────────────
// Przewijanie treści widoku sterowane z bloku, np. czat (Messenger)
// zjeżdża do nowej wiadomości, a podekran wyjaśnienia startuje od góry.
// Dostarcza ModuleSwipeArea (ScrollView odtwarzacza).
// ─────────────────────────────────────────────────────────────

export type ModuleScroll = {
  scrollToTop: (animated?: boolean) => void;
  scrollToEnd: (animated?: boolean) => void;
};

const noop = () => {};

export const ModuleScrollContext = createContext<ModuleScroll>({
  scrollToTop: noop,
  scrollToEnd: noop,
});

export function useModuleScroll(): ModuleScroll {
  return useContext(ModuleScrollContext);
}
