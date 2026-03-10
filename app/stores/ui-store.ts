import { create } from "zustand";

type UiState = {
  isSidebarOpen: boolean;
  isModalOpen: boolean;
  setUiState: (next: Partial<Pick<UiState, "isSidebarOpen" | "isModalOpen">>) => void;
};

export const useUiStore = create<UiState>((set) => ({
  isSidebarOpen: true,
  isModalOpen: false,
  setUiState: (next) => set((state) => ({ ...state, ...next })),
}));
