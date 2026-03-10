export function Avatar({ initials }: { initials: string }) {
  return (
    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-300 text-xs font-semibold text-slate-800">
      {initials}
    </span>
  );
}
