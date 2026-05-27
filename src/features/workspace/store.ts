import { create } from "zustand";
import { persist } from "zustand/middleware";
import { createBlankPalette, type Palette } from "@/features/palette";

interface WorkspaceStore {
  palettes: Palette[];
  activeId: string | null;

  createPalette(name?: string): string;
  duplicatePalette(id: string): string | null;
  deletePalette(id: string): void;
  setActive(id: string | null): void;

  /** Заменить палитру в списке (используется adapter'ом palette store). */
  savePalette(palette: Palette): void;

  /** Импорт сериализованной палитры (например, из JSON). */
  importPalette(palette: Palette): string;
}

export const useWorkspaceStore = create<WorkspaceStore>()(
  persist(
    (set, get) => ({
      palettes: [],
      activeId: null,

      createPalette: (name) => {
        const palette = createBlankPalette(name);
        set((s) => ({
          palettes: [...s.palettes, palette],
          activeId: palette.id,
        }));
        return palette.id;
      },

      duplicatePalette: (id) => {
        const source = get().palettes.find((p) => p.id === id);
        if (!source) return null;
        const clone = createBlankPalette(`${source.name} (copy)`);
        const next: Palette = {
          ...source,
          id: clone.id,
          name: clone.name,
          createdAt: clone.createdAt,
          updatedAt: clone.updatedAt,
        };
        set((s) => ({
          palettes: [...s.palettes, next],
          activeId: next.id,
        }));
        return next.id;
      },

      deletePalette: (id) => {
        set((s) => {
          const palettes = s.palettes.filter((p) => p.id !== id);
          const activeId =
            s.activeId === id ? (palettes[0]?.id ?? null) : s.activeId;
          return { palettes, activeId };
        });
      },

      setActive: (id) => set({ activeId: id }),

      savePalette: (palette) => {
        set((s) => ({
          palettes: s.palettes.map((p) =>
            p.id === palette.id ? palette : p
          ),
        }));
      },

      importPalette: (palette) => {
        set((s) => ({
          palettes: [...s.palettes, palette],
          activeId: palette.id,
        }));
        return palette.id;
      },
    }),
    {
      name: "palette-generator:workspace:v1",
      version: 1,
    }
  )
);
