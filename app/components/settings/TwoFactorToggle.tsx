"use client";

import { Button } from "../ui/Button";

export function TwoFactorToggle({
  enabled,
  onToggle,
}: {
  enabled: boolean;
  onToggle: (enabled: boolean) => void;
}) {
  return (
    <Button onClick={() => onToggle(!enabled)} variant={enabled ? "secondary" : "primary"}>
      {enabled ? "Disable" : "Enable"} 2FA
    </Button>
  );
}
