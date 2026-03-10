import { z } from "zod";

export const billingWebhookSchema = z.object({
  eventType: z.string().min(1),
  payload: z.record(z.string(), z.unknown()),
});
