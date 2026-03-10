import type { TextareaHTMLAttributes } from "react";

export function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className="min-h-28 w-full rounded-sm border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900" />;
}
