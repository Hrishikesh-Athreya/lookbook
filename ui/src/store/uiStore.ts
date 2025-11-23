import { create } from "zustand";
import type { UIStore } from "../types";

export const useUIStore = create<UIStore>((set) => ({
  sidebarOpen: true,
  selectedAssets: [],
  retouchModalOpen: false,
  textEditorOpen: false,
  exportModalOpen: false,

  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),

  toggleAssetSelection: (assetId) =>
    set((state) => ({
      selectedAssets: state.selectedAssets.includes(assetId)
        ? state.selectedAssets.filter((id) => id !== assetId)
        : [...state.selectedAssets, assetId],
    })),

  selectMultipleAssets: (assetIds) => set({ selectedAssets: assetIds }),

  clearSelection: () => set({ selectedAssets: [] }),

  setRetouchModalOpen: (open) => set({ retouchModalOpen: open }),
  setTextEditorOpen: (open) => set({ textEditorOpen: open }),
  setExportModalOpen: (open) => set({ exportModalOpen: open }),
}));
