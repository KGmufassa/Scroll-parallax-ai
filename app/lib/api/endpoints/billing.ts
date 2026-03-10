import { apiRequest } from "../client";

type SubscriptionSummary = {
  plan?: string;
} | null;

export function getEntitlements() {
  return apiRequest<{ subscription: SubscriptionSummary; usage: unknown }>("/api/v1/billing/entitlements");
}

export function sendBillingWebhook(payload: { eventType: string; payload: Record<string, unknown> }) {
  return apiRequest<{ accepted: boolean; eventType: string }>("/api/v1/billing/webhooks", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
