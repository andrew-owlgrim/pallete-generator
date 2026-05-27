import { create } from "zustand";
import { temporal } from "zundo";
import type { Color } from "culori";
import { createId } from "@/utils/id";
import type {
  ColorInputModel,
  InterpolationModel,
  KeyColor,
  Palette,
  PatternConfig,
  StopSet,
  ToneAnchor,
} from "./types";
import { createDefaultToneScale, sortAnchors } from "./tone-scale";

interface PaletteStore {
  palette: Palette | null;

  load(palette: Palette | null): void;
  rename(name: string): void;

  // KeyColors
  addKeyColor(value: Color, label?: string): string | null;
  updateKeyColor(id: string, patch: Partial<Omit<KeyColor, "id">>): void;
  removeKeyColor(id: string): void;

  // ToneScale
  addAnchor(keyColorId: string, position: number, color: Color): string | null;
  updateAnchor(
    keyColorId: string,
    anchorId: string,
    patch: Partial<Omit<ToneAnchor, "id" | "kind">>,
  ): void;
  removeAnchor(keyColorId: string, anchorId: string): void;
  moveAnchor(keyColorId: string, anchorId: string, position: number): void;

  // Stops
  setStopCount(count: number): void;
  setStopFixed(index: number, position: number): void;
  clearStopFixed(index: number): void;

  // Palette settings
  setInputModel(model: ColorInputModel): void;
  setInterpolationModel(model: InterpolationModel): void;

  // Pattern
  setPatternConfig(config: Partial<PatternConfig>): void;
}

const touchPalette = (p: Palette): Palette => ({
  ...p,
  updatedAt: Date.now(),
});

const withPalette = (
  state: PaletteStore,
  mut: (p: Palette) => Palette,
): Pick<PaletteStore, "palette"> => {
  if (!state.palette) return { palette: null };
  return { palette: touchPalette(mut(state.palette)) };
};

export const usePaletteStore = create<PaletteStore>()(
  temporal(
    (set, get) => ({
      palette: null,

      load: (palette) => set({ palette }),

      rename: (name) => set((s) => withPalette(s, (p) => ({ ...p, name }))),

      addKeyColor: (value, label) => {
        const state = get();
        if (!state.palette) return null;
        const keyColor: KeyColor = { id: createId(), value, label };
        const toneScale = createDefaultToneScale(keyColor);
        set((s) =>
          withPalette(s, (p) => ({
            ...p,
            keyColors: [...p.keyColors, keyColor],
            toneScales: { ...p.toneScales, [keyColor.id]: toneScale },
          })),
        );
        return keyColor.id;
      },

      updateKeyColor: (id, patch) =>
        set((s) =>
          withPalette(s, (p) => ({
            ...p,
            keyColors: p.keyColors.map((k) =>
              k.id === id ? { ...k, ...patch } : k,
            ),
          })),
        ),

      removeKeyColor: (id) =>
        set((s) =>
          withPalette(s, (p) => {
            const { [id]: _removed, ...rest } = p.toneScales;
            return {
              ...p,
              keyColors: p.keyColors.filter((k) => k.id !== id),
              toneScales: rest,
            };
          }),
        ),

      addAnchor: (keyColorId, position, color) => {
        const state = get();
        const scale = state.palette?.toneScales[keyColorId];
        if (!scale) return null;
        const anchor: ToneAnchor = {
          id: createId(),
          position,
          kind: "custom",
          color,
        };
        set((s) =>
          withPalette(s, (p) => ({
            ...p,
            toneScales: {
              ...p.toneScales,
              [keyColorId]: {
                ...scale,
                anchors: sortAnchors([...scale.anchors, anchor]),
              },
            },
          })),
        );
        return anchor.id;
      },

      updateAnchor: (keyColorId, anchorId, patch) =>
        set((s) =>
          withPalette(s, (p) => {
            const scale = p.toneScales[keyColorId];
            if (!scale) return p;
            return {
              ...p,
              toneScales: {
                ...p.toneScales,
                [keyColorId]: {
                  ...scale,
                  anchors: sortAnchors(
                    scale.anchors.map((a) =>
                      a.id === anchorId
                        ? ({ ...a, ...patch } as ToneAnchor)
                        : a,
                    ),
                  ),
                },
              },
            };
          }),
        ),

      removeAnchor: (keyColorId, anchorId) =>
        set((s) =>
          withPalette(s, (p) => {
            const scale = p.toneScales[keyColorId];
            if (!scale) return p;
            const target = scale.anchors.find((a) => a.id === anchorId);
            if (!target || target.kind === "key") return p; // key якорь не удаляется
            return {
              ...p,
              toneScales: {
                ...p.toneScales,
                [keyColorId]: {
                  ...scale,
                  anchors: scale.anchors.filter((a) => a.id !== anchorId),
                },
              },
            };
          }),
        ),

      moveAnchor: (keyColorId, anchorId, position) =>
        get().updateAnchor(keyColorId, anchorId, { position }),

      setStopCount: (count) =>
        set((s) =>
          withPalette(s, (p) => ({
            ...p,
            stops: { ...p.stops, count: Math.max(2, Math.floor(count)) },
          })),
        ),

      setStopFixed: (index, position) =>
        set((s) =>
          withPalette(s, (p) => {
            const next: StopSet = {
              ...p.stops,
              fixed: { ...p.stops.fixed, [index]: position },
            };
            return { ...p, stops: next };
          }),
        ),

      clearStopFixed: (index) =>
        set((s) =>
          withPalette(s, (p) => {
            const { [index]: _, ...rest } = p.stops.fixed;
            return { ...p, stops: { ...p.stops, fixed: rest } };
          }),
        ),

      setInputModel: (model) =>
        set((s) => withPalette(s, (p) => ({ ...p, inputModel: model }))),

      setInterpolationModel: (model) =>
        set((s) =>
          withPalette(s, (p) => ({ ...p, interpolationModel: model })),
        ),

      setPatternConfig: (config) =>
        set((s) =>
          withPalette(s, (p) => ({
            ...p,
            pattern: {
              preset: "circles",
              seed: 0,
              density: 0.5,
              noise: 0.5,
              ...p.pattern,
              ...config,
            },
          })),
        ),
    }),
    {
      partialize: (state) => ({ palette: state.palette }),
      equality: (a, b) => a.palette === b.palette,
      limit: 100,
    },
  ),
);

/** Сброс undo/redo истории (используется при загрузке другой палитры). */
export const clearPaletteHistory = () => {
  usePaletteStore.temporal.getState().clear();
};
