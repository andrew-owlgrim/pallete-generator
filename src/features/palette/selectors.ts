import type { KeyColor, Palette, Swatch, ToneScale } from "./types";
import { computeSwatches } from "./compute-swatches";
import { resolveStops } from "./stops";

export const selectSwatches = (palette: Palette | null): Swatch[] =>
  palette ? computeSwatches(palette) : [];

export const selectResolvedStops = (palette: Palette | null): number[] =>
  palette ? resolveStops(palette.stops) : [];

export const selectKeyColorById = (
  palette: Palette | null,
  id: string
): KeyColor | undefined => palette?.keyColors.find((k) => k.id === id);

export const selectToneScaleFor = (
  palette: Palette | null,
  keyColorId: string
): ToneScale | undefined => palette?.toneScales[keyColorId];
