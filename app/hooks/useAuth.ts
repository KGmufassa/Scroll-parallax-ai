"use client";

import { useEffect, useState } from "react";
import { getSession } from "../lib/api/endpoints/auth";
import { useAuthStore } from "../stores/auth-store";

export function useAuth() {
  const [status, setStatus] = useState<"loading" | "authenticated" | "anonymous">("loading");
  const setAuthState = useAuthStore((state) => state.setAuthState);

  useEffect(() => {
    void getSession()
      .then((user) => {
        setAuthState({ userId: user.id, tenantId: user.tenantId });
        setStatus("authenticated");
      })
      .catch(() => setStatus("anonymous"));
  }, []);

  return { status };
}
