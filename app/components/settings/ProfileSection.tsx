"use client";

import { useSettingsProfile } from "../../hooks/useSettingsProfile";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { SectionHeading } from "../ui/SectionHeading";
import { Textarea } from "../ui/Textarea";

export function ProfileSection() {
  const { saveProfile, saving } = useSettingsProfile("00000000-0000-0000-0000-000000000001");
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5">
      <SectionHeading title="Profile" subtitle="Update the display details shown across published projects." />
      <div className="space-y-3">
        <Input placeholder="Display name" />
        <Textarea placeholder="Bio" maxLength={280} />
      </div>
      <Button className="mt-3" onClick={() => void saveProfile({ displayName: "Creator", bio: "Parallax artist" })} disabled={saving}>
        {saving ? "Saving..." : "Save profile"}
      </Button>
    </section>
  );
}
