"use client";

import { useQuery } from "@tanstack/react-query";
import { getEntitlements } from "../lib/api/endpoints/billing";
import { queryKeys } from "../lib/queryKeys";

export function useBilling() {
  const billingQuery = useQuery({
    queryKey: queryKeys.billing,
    queryFn: getEntitlements,
  });

  return {
    plan: billingQuery.data?.subscription?.plan ?? "free",
    usage: billingQuery.data?.usage ?? null,
    loading: billingQuery.isLoading,
  };
}
