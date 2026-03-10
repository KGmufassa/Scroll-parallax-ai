import Link from "next/link";

export function MarketingHeader() {
  return (
    <header className="border-b border-slate-200/70 bg-white/80 backdrop-blur">
      <nav aria-label="Marketing" className="mx-auto flex w-[min(1100px,calc(100%-3rem))] items-center justify-between py-4">
        <Link className="text-lg font-semibold text-slate-900" href="/">
          Scroll Parallax AI
        </Link>
        <div className="flex items-center gap-6 text-sm text-slate-600">
          <Link href="/demo">Demo</Link>
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/settings">Settings</Link>
          <Link href="/signup" className="rounded-lg bg-primary px-3 py-2 font-semibold text-slate-900">
            Sign up
          </Link>
        </div>
      </nav>
    </header>
  );
}
