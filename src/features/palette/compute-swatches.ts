import { interpolate, converter } from "culori";
import type {
  InterpolationModel,
  KeyColor,
  Palette,
  Swatch,
  ToneAnchor,
  ToneScale,
} from "./types";
import { resolveStops } from "./stops";
import { sortAnchors } from "./tone-scale";

const toOklch = converter("oklch");

function resolveAnchorColor(
  anchor: ToneAnchor,
  keyColor: KeyColor
): ReturnType<typeof toOklch> | { mode: string } {
  if (anchor.kind === "key") {
    return keyColor.value;
  }
  return anchor.color;
}

/**
 * Цвет на тональной шкале в позиции `position` (0..100).
 * Использует попарную интерполяцию между ближайшими якорями.
 */
export function colorAtPosition(
  scale: ToneScale,
  keyColor: KeyColor,
  position: number,
  model: InterpolationModel
) {
  const anchors = sortAnchors(scale.anchors);
  if (anchors.length === 0) return keyColor.value;
  if (anchors.length === 1) {
    return resolveAnchorColor(anchors[0], keyColor);
  }

  // Найти сегмент.
  let left = anchors[0];
  let right = anchors[anchors.length - 1];
  for (let i = 0; i < anchors.length - 1; i++) {
    if (position >= anchors[i].position && position <= anchors[i + 1].position) {
      left = anchors[i];
      right = anchors[i + 1];
      break;
    }
  }

  if (position <= left.position) return resolveAnchorColor(left, keyColor);
  if (position >= right.position) return resolveAnchorColor(right, keyColor);

  const span = right.position - left.position;
  const t = span === 0 ? 0 : (position - left.position) / span;

  const lerp = interpolate(
    [
      resolveAnchorColor(left, keyColor),
      resolveAnchorColor(right, keyColor),
    ] as never,
    model
  );
  return lerp(t);
}

/** Вычисляет все swatches палитры. */
export function computeSwatches(palette: Palette): Swatch[] {
  const positions = resolveStops(palette.stops);
  const out: Swatch[] = [];
  for (const keyColor of palette.keyColors) {
    const scale = palette.toneScales[keyColor.id];
    if (!scale) continue;
    positions.forEach((position, stopIndex) => {
      out.push({
        keyColorId: keyColor.id,
        stopIndex,
        position,
        color: colorAtPosition(
          scale,
          keyColor,
          position,
          palette.interpolationModel
        ) as Swatch["color"],
      });
    });
  }
  return out;
}
