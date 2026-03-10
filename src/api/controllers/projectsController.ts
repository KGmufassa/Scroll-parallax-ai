import { Router } from "express";
import { ProjectService } from "../../services/projectService";
import { GenerationService } from "../../services/generationService";
import { PublishService } from "../../services/publishService";
import { validateBody, validateParams } from "../../middleware/validate";
import {
  addProjectImageSchema,
  createProjectSchema,
  generateProjectSchema,
  publishProjectSchema,
  reorderProjectImagesSchema,
  updateProjectSettingsSchema,
} from "../validators/projectValidators";
import { projectIdParamSchema } from "../validators/commonValidators";

const projectService = new ProjectService();
const generationService = new GenerationService();
const publishService = new PublishService();

export const projectsController = Router();

projectsController.get("/", async (req, res, next) => {
  try {
    const projects = await projectService.listProjects(req.context.tenantId!);
    res.status(200).json({ data: projects });
  } catch (error) {
    next(error);
  }
});

projectsController.post("/", validateBody(createProjectSchema), async (req, res, next) => {
  try {
    const project = await projectService.createProject({
      tenantId: req.context.tenantId!,
      userId: req.context.userId!,
      ...req.body,
    });
    res.status(201).json({ data: project });
  } catch (error) {
    next(error);
  }
});

projectsController.post(
  "/:projectId/images",
  validateParams(projectIdParamSchema),
  validateBody(addProjectImageSchema),
  async (req, res, next) => {
    try {
      const projectId = String(req.params.projectId);
      const image = await projectService.addProjectImage({
        tenantId: req.context.tenantId!,
        projectId,
        ...req.body,
      });
      res.status(201).json({ data: image });
    } catch (error) {
      next(error);
    }
  },
);

projectsController.patch(
  "/:projectId/sequence",
  validateParams(projectIdParamSchema),
  validateBody(reorderProjectImagesSchema),
  async (req, res, next) => {
    try {
      const projectId = String(req.params.projectId);
      await projectService.reorderImages(req.context.tenantId!, projectId, req.body.sequence);
      res.status(200).json({ data: { ok: true } });
    } catch (error) {
      next(error);
    }
  },
);

projectsController.post(
  "/:projectId/generate",
  validateParams(projectIdParamSchema),
  validateBody(generateProjectSchema),
  async (req, res, next) => {
    try {
      const projectId = String(req.params.projectId);
      const job = await generationService.enqueueGeneration(req.context.tenantId!, projectId, req.body.mode);
      res.status(202).json({ data: job });
    } catch (error) {
      next(error);
    }
  },
);

projectsController.get("/:projectId/scenes", validateParams(projectIdParamSchema), async (req, res, next) => {
  try {
    const projectId = String(req.params.projectId);
    const scenes = await projectService.getScenes(req.context.tenantId!, projectId);
    res.status(200).json({ data: scenes });
  } catch (error) {
    next(error);
  }
});

projectsController.patch(
  "/:projectId/settings",
  validateParams(projectIdParamSchema),
  validateBody(updateProjectSettingsSchema),
  async (_req, res) => {
    res.status(200).json({ data: { ok: true } });
  },
);

projectsController.post("/:projectId/fix-pass/complete", validateParams(projectIdParamSchema), async (req, res, next) => {
  try {
    const projectId = String(req.params.projectId);
    await projectService.completeFixPass(req.context.tenantId!, projectId);
    res.status(200).json({ data: { ok: true } });
  } catch (error) {
    next(error);
  }
});

projectsController.post(
  "/:projectId/publish",
  validateParams(projectIdParamSchema),
  validateBody(publishProjectSchema),
  async (req, res, next) => {
    try {
      const projectId = String(req.params.projectId);
      const link = await publishService.publishProject(req.context.tenantId!, projectId, req.body.visibility);
      res.status(200).json({ data: link });
    } catch (error) {
      next(error);
    }
  },
);

projectsController.post("/:projectId/unpublish", validateParams(projectIdParamSchema), async (req, res, next) => {
  try {
    const projectId = String(req.params.projectId);
    await publishService.unpublishProject(req.context.tenantId!, projectId);
    res.status(200).json({ data: { ok: true } });
  } catch (error) {
    next(error);
  }
});
