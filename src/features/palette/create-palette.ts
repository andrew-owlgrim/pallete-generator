import { createId } from "@/utils/id";
import type { Palette } from "./types";
import { createDefaultStops } from "./stops";

export function createBlankPalette(name = "Untitled palette"): Palette {
  const now = Date.now();
  return {
    id: createId(),
    name,
    createdAt: now,
    updatedAt: now,
    keyColors: [],
    toneScales: {},
    stops: createDefaultStops(),
    inputModel: "hex",
    interpolationModel: "oklch",
  };
}
