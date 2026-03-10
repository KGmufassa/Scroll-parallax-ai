"use client";

import { useQuery } from "@tanstack/react-query";
import { listProjects } from "../lib/api/endpoints/projects";
import { getEntitlements } from "../lib/api/endpoints/billing";
import { queryKeys } from "../lib/queryKeys";

export function useDashboardStats() {
  const statsQuery = useQuery({
    queryKey: queryKeys.dashboardStats,
    queryFn: async () => {
      const [projects, entitlements] = await Promise.all([listProjects(), getEntitlements()]);
      return {
        projects: projects.length,
        plan: entitlements.subscription?.plan ?? "free",
      };
    },
  });

  return {
    stats: statsQuery.data ?? { projects: 0, plan: "free" },
    loading: statsQuery.isLoading,
  };
}
