import { Button } from "../ui/Button";
import Link from "next/link";

export function FinalCta() {
  return (
    <section className="rounded-2xl bg-primary p-8 text-slate-900">
      <h2 className="text-2xl font-semibold">Ready to launch your first parallax project?</h2>
      <p className="mt-2 max-w-xl text-slate-800">Create your workspace, upload assets, and ship a playable story in one flow.</p>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <Link href="/signup">
          <Button variant="secondary">Sign up free</Button>
        </Link>
        <Link href="/dashboard">
          <Button variant="secondary">Open dashboard</Button>
        </Link>
        <Link href="/settings">
          <Button variant="secondary">Open settings</Button>
        </Link>
      </div>
    </section>
  );
}
