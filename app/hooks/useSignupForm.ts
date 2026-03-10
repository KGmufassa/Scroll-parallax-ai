"use client";

import { useState } from "react";
import { signup } from "../lib/api/endpoints/auth";
import { setSessionToken } from "../lib/auth/session";
import { useAuthStore } from "../stores/auth-store";

export type SignupValues = {
  fullName: string;
  email: string;
  password: string;
};

export function useSignupForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const setAuthState = useAuthStore((state) => state.setAuthState);

  async function submit(values: SignupValues) {
    if (!values.fullName.trim()) {
      throw new Error("Full name is required");
    }
    if (!values.email.includes("@")) {
      throw new Error("Email must be valid");
    }
    if (values.password.length < 8) {
      throw new Error("Password must be at least 8 characters");
    }

    setLoading(true);
    setError(null);
    try {
      const session = await signup(values);
      setSessionToken(session.token);
      setAuthState({ userId: session.user.id, tenantId: session.user.tenantId });
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Signup failed");
      throw submitError;
    } finally {
      setLoading(false);
    }
  }

  return { loading, error, submit };
}
