import { Button } from "../ui/Button";

export function UpgradeBanner() {
  return (
    <aside className="rounded-xl bg-gradient-to-r from-[#162f1a] to-[#2a4730] p-5 text-slate-50">
      <p className="text-sm">Unlock higher render throughput with Pro.</p>
      <Button className="mt-3" variant="secondary">Upgrade</Button>
    </aside>
  );
}
