import { Button } from "../ui/Button";

export function HeroSection() {
  return (
    <section className="grid gap-5 rounded-2xl bg-gradient-to-br from-slate-900 to-[#1e3322] p-8 text-slate-50 md:grid-cols-[1fr_auto] md:items-end">
      <div className="space-y-4">
        <p className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.15em]">AI Story Studio</p>
        <h1 className="max-w-2xl text-3xl font-semibold leading-tight md:text-5xl">Turn static media into cinematic scroll stories.</h1>
        <p className="max-w-xl text-slate-200">Upload, sequence, and publish parallax experiences in minutes.</p>
      </div>
      <Button>Start creating</Button>
    </section>
  );
}
