import { useEffect } from "react";
import {
  clearPaletteHistory,
  usePaletteStore,
} from "@/features/palette";
import { useWorkspaceStore } from "@/features/workspace";

/**
 * Связывает workspace store (источник правды для списка) и palette store
 * (источник правды для активной палитры + history).
 * - При смене activeId загружает соответствующую палитру и сбрасывает историю.
 * - При изменении активной палитры записывает её обратно в workspace.
 */
export function usePaletteSync() {
  const activeId = useWorkspaceStore((s) => s.activeId);

  // Load on activeId change.
  useEffect(() => {
    const palette =
      useWorkspaceStore
        .getState()
        .palettes.find((p) => p.id === activeId) ?? null;
    usePaletteStore.getState().load(palette);
    clearPaletteHistory();
  }, [activeId]);

  // Persist palette mutations back to workspace.
  useEffect(() => {
    const unsubscribe = usePaletteStore.subscribe((state, prev) => {
      if (state.palette && state.palette !== prev.palette) {
        useWorkspaceStore.getState().savePalette(state.palette);
      }
    });
    return unsubscribe;
  }, []);
}
