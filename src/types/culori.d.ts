declare module "culori" {
  export interface Rgb {
    mode: "rgb";
    r: number;
    g: number;
    b: number;
    alpha?: number;
  }

  export interface Hsl {
    mode: "hsl";
    h?: number;
    s: number;
    l: number;
    alpha?: number;
  }

  export interface Oklch {
    mode: "oklch";
    l: number;
    c: number;
    h?: number;
    alpha?: number;
  }

  export interface Oklab {
    mode: "oklab";
    l: number;
    a: number;
    b: number;
    alpha?: number;
  }

  export interface Lab {
    mode: "lab";
    l: number;
    a: number;
    b: number;
    alpha?: number;
  }

  export interface Lch {
    mode: "lch";
    l: number;
    c: number;
    h?: number;
    alpha?: number;
  }

  export interface Hsv {
    mode: "hsv";
    h?: number;
    s: number;
    v: number;
    alpha?: number;
  }

  export interface Hwb {
    mode: "hwb";
    h?: number;
    w: number;
    b: number;
    alpha?: number;
  }

  export type Color =
    | Rgb
    | Hsl
    | Oklch
    | Oklab
    | Lab
    | Lch
    | Hsv
    | Hwb;

  export type ColorMode = Color["mode"];

  type ModeToColor = {
    rgb: Rgb;
    hsl: Hsl;
    oklch: Oklch;
    oklab: Oklab;
    lab: Lab;
    lch: Lch;
    hsv: Hsv;
    hwb: Hwb;
  };

  export function parse(color: string): Color | undefined;

  export function converter<M extends ColorMode>(
    mode: M
  ): (color: Color | string) => ModeToColor[M];

  export function formatHex(color: Color | string): string | undefined;
  export function formatRgb(color: Color | string): string | undefined;
  export function formatHsl(color: Color | string): string | undefined;
  export function formatCss(color: Color | string): string | undefined;

  export function oklch(color: Color | string): Oklch | undefined;
  export function rgb(color: Color | string): Rgb | undefined;
  export function hsl(color: Color | string): Hsl | undefined;

  export function interpolate(
    colors: Array<Color | string>,
    mode?: ColorMode
  ): (t: number) => Color;

  export function samples(n: number): number[];
  export function lerp(t: number, a: number, b: number): number;

  export function clampRgb(color: Color): Rgb;
  export function clampChroma(color: Color, mode?: ColorMode): Color;

  export function differenceEuclidean(
    mode?: ColorMode
  ): (a: Color, b: Color) => number;

  export function nearest<T extends Color | string>(
    colors: T[],
    differenceFunction?: (a: Color, b: Color) => number
  ): (color: Color | string, n?: number) => T[];
}
