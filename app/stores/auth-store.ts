import { create } from "zustand";

type AuthState = {
  userId: string | null;
  tenantId: string | null;
  setAuthState: (next: Partial<Pick<AuthState, "userId" | "tenantId">>) => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  userId: null,
  tenantId: null,
  setAuthState: (next) => set((state) => ({ ...state, ...next })),
}));
