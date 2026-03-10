export function StatTile({ label, value }: { label: string; value: string | number }) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4">
      <p className="text-xs uppercase tracking-[0.12em] text-slate-500">{label}</p>
      <strong className="mt-2 block text-2xl text-slate-900">{value}</strong>
    </article>
  );
}
