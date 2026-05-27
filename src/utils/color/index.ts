import {
  type Color,
  formatHex,
  formatRgb,
  formatHsl,
  parse,
  converter,
} from "culori";

export type { Color };
export { formatHex, formatRgb, formatHsl, parse, converter };

export function toOklch(color: string | Color) {
  const toOklchSpace = converter("oklch");
  const parsed = typeof color === "string" ? parse(color) : color;
  return parsed ? toOklchSpace(parsed) : undefined;
}

export function isValidColor(value: string): boolean {
  return parse(value) !== undefined;
}
