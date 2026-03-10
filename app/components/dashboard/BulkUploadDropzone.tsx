"use client";

import { useUploadQueue } from "../../hooks/useUploadQueue";
import { Button } from "../ui/Button";
import { Progress } from "../ui/Progress";

export function BulkUploadDropzone() {
  const { addFile, queue } = useUploadQueue();

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5">
      <h2 className="text-lg font-semibold text-slate-900">Bulk upload</h2>
      <p className="mt-1 text-sm text-slate-600">Drop files from your storyboard and queue them for sequencing.</p>
      <Button onClick={() => addFile("scene-asset.png")}>Add sample file</Button>
      <div className="mt-4 space-y-2">
        {queue.map((item) => (
          <div key={item.id} className="space-y-1">
            <p className="text-xs text-slate-600">{item.name}</p>
            <Progress value={item.progress} />
          </div>
        ))}
      </div>
    </section>
  );
}
