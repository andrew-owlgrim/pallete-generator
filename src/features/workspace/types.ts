import type { Palette } from "@/features/palette";

export interface WorkspaceState {
  palettes: Palette[];
  activeId: string | null;
}
