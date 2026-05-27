import { converter } from "culori";
import { createId } from "@/utils/id";
import type { KeyColor, ToneAnchor, ToneScale } from "./types";

const toOklch = converter("oklch");

/**
 * Создаёт дефолтную тональную шкалу для нового ключевого цвета:
 *   dark (custom, position 0)  →  key (kind: "key", position = keyL*100)  →  light (custom, position 100)
 * Тёмный/светлый якоря имеют hue ключевого цвета и мягко уменьшенную chroma.
 */
export function createDefaultToneScale(keyColor: KeyColor): ToneScale {
  const k = toOklch(keyColor.value);
  const h = k?.h ?? 0;
  const c = k?.c ?? 0;
  const l = k?.l ?? 0.5;

  const darkAnchor: ToneAnchor = {
    id: createId(),
    position: 0,
    kind: "custom",
    color: { mode: "oklch", l: 0.05, c: c * 0.3, h },
  };

  const keyAnchor: ToneAnchor = {
    id: createId(),
    position: Math.round(l * 100),
    kind: "key",
  };

  const lightAnchor: ToneAnchor = {
    id: createId(),
    position: 100,
    kind: "custom",
    color: { mode: "oklch", l: 0.98, c: c * 0.15, h },
  };

  return {
    keyColorId: keyColor.id,
    anchors: [darkAnchor, keyAnchor, lightAnchor].sort(
      (a, b) => a.position - b.position
    ),
  };
}

/** Сортирует якоря по position. */
export function sortAnchors(anchors: ToneAnchor[]): ToneAnchor[] {
  return [...anchors].sort((a, b) => a.position - b.position);
}
