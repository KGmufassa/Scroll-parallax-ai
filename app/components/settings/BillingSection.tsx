"use client";

import { useBilling } from "../../hooks/useBilling";
import { SectionHeading } from "../ui/SectionHeading";
import { PaymentMethodItem } from "./PaymentMethodItem";

export function BillingSection() {
  const { plan } = useBilling();
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5">
      <SectionHeading title="Billing" subtitle="Manage your subscription and payment method." />
      <p className="mb-3 text-sm text-slate-700">Current plan: <strong>{plan}</strong></p>
      <ul className="space-y-2">
        <PaymentMethodItem label="Visa ending in 4242" />
      </ul>
    </section>
  );
}
