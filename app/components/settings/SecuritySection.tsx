"use client";

import { useSecuritySettings } from "../../hooks/useSecuritySettings";
import { SectionHeading } from "../ui/SectionHeading";
import { TwoFactorToggle } from "./TwoFactorToggle";

export function SecuritySection() {
  const { twoFactorEnabled, toggleTwoFactor } = useSecuritySettings("00000000-0000-0000-0000-000000000001");
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5">
      <SectionHeading title="Security" subtitle="Control login hardening and account access." />
      <TwoFactorToggle enabled={twoFactorEnabled} onToggle={(enabled) => void toggleTwoFactor(enabled)} />
    </section>
  );
}
