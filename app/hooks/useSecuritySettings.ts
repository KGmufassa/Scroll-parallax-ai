"use client";

import { useState } from "react";
import { updateProjectSettings } from "../lib/api/endpoints/projects";

export function useSecuritySettings(projectId: string) {
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

  async function toggleTwoFactor(enabled: boolean) {
    await updateProjectSettings(projectId, { editorMode: enabled ? "advanced" : "simple" });
    setTwoFactorEnabled(enabled);
  }

  return { twoFactorEnabled, toggleTwoFactor };
}
