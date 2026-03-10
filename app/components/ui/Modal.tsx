import type { ReactNode } from "react";

export function Modal({ open, children }: { open: boolean; children: ReactNode }) {
  if (!open) {
    return null;
  }

  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 grid place-items-center bg-slate-900/50 p-4">
      <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">{children}</div>
    </div>
  );
}
