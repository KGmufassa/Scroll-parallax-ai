import { create } from "zustand";

export type UploadItem = {
  id: string;
  name: string;
  progress: number;
};

type UploadState = {
  queue: UploadItem[];
  enqueueUpload: (item: UploadItem) => void;
  updateUploadProgress: (id: string, progress: number) => void;
};

export const useUploadStore = create<UploadState>((set) => ({
  queue: [],
  enqueueUpload: (item) => set((state) => ({ queue: [...state.queue, item] })),
  updateUploadProgress: (id, progress) =>
    set((state) => ({
      queue: state.queue.map((item) => (item.id === id ? { ...item, progress } : item)),
    })),
}));
