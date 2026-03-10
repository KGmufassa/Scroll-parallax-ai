import Link from "next/link";

export function SidebarNav() {
  return (
    <nav aria-label="Dashboard" className="border-r border-slate-200 bg-white px-5 py-6">
      <p className="mb-6 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Workspace</p>
      <div className="flex gap-2 md:flex-col">
        <Link className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100" href="/dashboard">
          Dashboard
        </Link>
        <Link className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100" href="/settings">
          Settings
        </Link>
      </div>
    </nav>
  );
}
