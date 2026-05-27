import type { Color } from "culori";

export type ColorInputModel = "hex" | "rgb" | "hsl" | "oklch";
export type InterpolationModel =
  | "oklch"
  | "oklab"
  | "lab"
  | "lch"
  | "hsl";

/**
 * Якорь на тональном градиенте.
 * - "key"    — ссылка на keyColor; цвет резолвится из keyColors[id].value,
 *              нередактируемый, неудаляемый.
 * - "custom" — обычная точка с собственным цветом, можно двигать/удалять.
 */
export type ToneAnchor =
  | { id: string; position: number; kind: "key" }
  | { id: string; position: number; kind: "custom"; color: Color };

/**
 * Тональный градиент ключевого цвета.
 * Инвариант: ≥ 2 якоря; ровно один с kind="key"; позиции 0..100.
 */
export interface ToneScale {
  keyColorId: string;
  anchors: ToneAnchor[];
}

export interface KeyColor {
  id: string;
  label?: string;
  value: Color;
}

/**
 * Стопы — позиции, в которых снимаются swatches.
 * Незаданные индексы авто-интерполируются равномерно между фиксированными.
 */
export interface StopSet {
  count: number;
  fixed: Record<number, number>;
}

export interface Swatch {
  keyColorId: string;
  stopIndex: number;
  position: number;
  color: Color;
}

export interface PatternConfig {
  preset: string;
  seed: number;
  density: number;
  noise: number;
}

export interface Palette {
  id: string;
  name: string;
  createdAt: number;
  updatedAt: number;

  keyColors: KeyColor[];
  toneScales: Record<string, ToneScale>;
  stops: StopSet;

  inputModel: ColorInputModel;
  interpolationModel: InterpolationModel;

  pattern?: PatternConfig;
}
