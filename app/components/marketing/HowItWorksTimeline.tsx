const steps = ["Upload assets", "Generate narrative", "Publish and share"];

export function HowItWorksTimeline() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6">
      <h2 className="mb-4 text-xl font-semibold">How it works</h2>
      <ol className="grid gap-3 md:grid-cols-3">
        {steps.map((step) => (
          <li key={step} className="rounded-lg bg-slate-50 p-4 text-sm text-slate-700">
            {step}
          </li>
        ))}
      </ol>
    </section>
  );
}
