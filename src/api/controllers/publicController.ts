import { Router } from "express";
import { validateParams } from "../../middleware/validate";
import { PublishService } from "../../services/publishService";
import { slugParamSchema } from "../validators/commonValidators";

const publishService = new PublishService();

export const publicController = Router();

publicController.get("/p/:slug", validateParams(slugParamSchema), async (req, res, next) => {
  try {
    const slug = String(req.params.slug);
    const link = await publishService.getPublicLink(slug);
    res.status(200).json({ data: link });
  } catch (error) {
    next(error);
  }
});
