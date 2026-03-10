"use client";

import { useUploadStore } from "../stores/upload-store";

export function useUploadQueue() {
  const queue = useUploadStore((state) => state.queue);
  const enqueueUpload = useUploadStore((state) => state.enqueueUpload);
  const updateUploadProgress = useUploadStore((state) => state.updateUploadProgress);

  function addFile(name: string) {
    const id = `${Date.now()}-${Math.random()}`;
    enqueueUpload({ id, name, progress: 0 });
    return id;
  }

  function setProgress(id: string, progress: number) {
    updateUploadProgress(id, progress);
  }

  return { queue, addFile, setProgress };
}
