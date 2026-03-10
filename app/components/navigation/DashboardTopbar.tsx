import { Avatar } from "../ui/Avatar";

export function DashboardTopbar() {
  return (
    <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
      <h1 className="text-xl font-semibold text-slate-900">Creator Workspace</h1>
      <Avatar initials="SP" />
    </header>
  );
}
