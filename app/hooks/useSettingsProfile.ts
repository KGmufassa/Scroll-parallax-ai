"use client";

import { useState } from "react";
import { updateProjectSettings } from "../lib/api/endpoints/projects";

export function useSettingsProfile(projectId: string) {
  const [saving, setSaving] = useState(false);

  async function saveProfile(payload: { displayName: string; bio: string }) {
    if (!payload.displayName.trim()) {
      throw new Error("Display name is required");
    }
    if (payload.bio.length > 280) {
      throw new Error("Bio exceeds maximum length");
    }
    setSaving(true);
    try {
      await updateProjectSettings(projectId, {
        editorMode: payload.displayName.length > 8 ? "advanced" : "simple",
      });
    } finally {
      setSaving(false);
    }
  }

  return { saving, saveProfile };
}
