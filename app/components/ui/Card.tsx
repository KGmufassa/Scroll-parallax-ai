import type { ReactNode } from "react";

export function Card({ children }: { children: ReactNode }) {
  return <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">{children}</section>;
}
