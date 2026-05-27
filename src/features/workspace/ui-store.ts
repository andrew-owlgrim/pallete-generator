import { create } from "zustand";

interface UiStore {
  selectedKeyColorId: string | null;
  selectedAnchorId: string | null;
  isSettingsOpen: boolean;
  isImageDropzoneOpen: boolean;

  selectKeyColor(id: string | null): void;
  selectAnchor(id: string | null): void;
  openSettings(): void;
  closeSettings(): void;
  openImageDropzone(): void;
  closeImageDropzone(): void;
}

export const useUiStore = create<UiStore>((set) => ({
  selectedKeyColorId: null,
  selectedAnchorId: null,
  isSettingsOpen: false,
  isImageDropzoneOpen: false,

  selectKeyColor: (id) => set({ selectedKeyColorId: id }),
  selectAnchor: (id) => set({ selectedAnchorId: id }),
  openSettings: () => set({ isSettingsOpen: true }),
  closeSettings: () => set({ isSettingsOpen: false }),
  openImageDropzone: () => set({ isImageDropzoneOpen: true }),
  closeImageDropzone: () => set({ isImageDropzoneOpen: false }),
}));
