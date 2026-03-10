"use client";

import { useDashboardStats } from "../../hooks/useDashboardStats";
import { StatTile } from "../ui/StatTile";

export function StatsGrid() {
  const { stats, loading } = useDashboardStats();

  return (
    <section className="grid gap-3 md:grid-cols-2">
      <StatTile label="Projects" value={stats.projects} />
      <StatTile label="Plan" value={stats.plan} />
      {loading ? <p className="text-sm text-slate-500">Refreshing usage data...</p> : null}
    </section>
  );
}
