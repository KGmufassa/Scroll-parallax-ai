import { Router } from "express";
import { GenerationService } from "../../services/generationService";
import { validateParams } from "../../middleware/validate";
import { jobIdParamSchema } from "../validators/commonValidators";

const generationService = new GenerationService();

export const jobsController = Router();

jobsController.get("/:jobId", validateParams(jobIdParamSchema), async (req, res, next) => {
  try {
    const jobId = String(req.params.jobId);
    const job = await generationService.getJob(req.context.tenantId!, jobId);
    res.status(200).json({ data: job });
  } catch (error) {
    next(error);
  }
});
