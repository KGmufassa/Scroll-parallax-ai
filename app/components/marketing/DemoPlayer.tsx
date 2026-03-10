export function DemoPlayer() {
  return (
    <section className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900">Demo Player</h2>
        <p className="mt-2 text-slate-600">Preview a generated scroll sequence before publishing.</p>
      </div>
      <div className="aspect-video rounded-xl bg-gradient-to-br from-slate-900 via-slate-700 to-slate-600" />
      <ol className="grid gap-3 text-sm text-slate-700 md:grid-cols-3">
        <li className="rounded-lg bg-slate-50 p-3">1. Upload visual assets</li>
        <li className="rounded-lg bg-slate-50 p-3">2. Choose generation mode</li>
        <li className="rounded-lg bg-slate-50 p-3">3. Review rendered flow</li>
      </ol>
    </section>
  );
}
