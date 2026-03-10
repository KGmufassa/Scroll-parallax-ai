import { Router } from "express";
import { BillingService } from "../../services/billingService";
import { validateBody } from "../../middleware/validate";
import { billingWebhookSchema } from "../validators/billingValidators";

const billingService = new BillingService();

export const billingController = Router();

billingController.get("/entitlements", async (req, res, next) => {
  try {
    const entitlements = await billingService.getEntitlements(req.context.tenantId!);
    res.status(200).json({ data: entitlements });
  } catch (error) {
    next(error);
  }
});

billingController.post("/webhooks", validateBody(billingWebhookSchema), async (req, res) => {
  res.status(200).json({ data: { accepted: true, eventType: req.body.eventType } });
});
