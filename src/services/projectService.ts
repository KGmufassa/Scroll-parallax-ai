import type { Project, ProjectImage, SceneConfig } from "../../db/models";
import { AppError } from "../core/errors";
import { ProjectImageRepository } from "./repositories/projectImageRepository";
import { ProjectRepository } from "./repositories/projectRepository";
import { SceneConfigRepository } from "./repositories/sceneConfigRepository";

type CreateProjectInput = {
  tenantId: string;
  userId: string;
  name: string;
  description?: string;
};

type AddImageInput = {
  tenantId: string;
  projectId: string;
  storageKey: string;
  mimeType: string;
  fileSizeBytes: number;
  sequenceIndex: number;
};

export class ProjectService {
  constructor(
    private readonly projectRepository = new ProjectRepository(),
    private readonly projectImageRepository = new ProjectImageRepository(),
    private readonly sceneConfigRepository = new SceneConfigRepository(),
  ) {}

  async listProjects(tenantId: string): Promise<Project[]> {
    return this.projectRepository.listByTenant(tenantId);
  }

  async createProject(input: CreateProjectInput): Promise<Project> {
    return this.projectRepository.create({
      tenantId: input.tenantId,
      ownerUserId: input.userId,
      name: input.name,
      description: input.description,
    });
  }

  async addProjectImage(input: AddImageInput): Promise<ProjectImage> {
    if (input.sequenceIndex < 0) {
      throw new AppError("sequenceIndex must be >= 0", "VALIDATION_ERROR", 422);
    }

    return this.projectImageRepository.addImage(input);
  }

  async reorderImages(
    tenantId: string,
    projectId: string,
    sequence: Array<{ imageId: string; sequenceIndex: number }>,
  ): Promise<void> {
    const seen = new Set<number>();
    for (const item of sequence) {
      if (item.sequenceIndex < 0 || seen.has(item.sequenceIndex)) {
        throw new AppError("Invalid sequence order", "VALIDATION_ERROR", 422);
      }
      seen.add(item.sequenceIndex);
    }

    await this.projectImageRepository.reorder(tenantId, projectId, sequence);
  }

  async getScenes(tenantId: string, projectId: string): Promise<SceneConfig[]> {
    return this.sceneConfigRepository.listByProject(tenantId, projectId);
  }

  async completeFixPass(tenantId: string, projectId: string): Promise<void> {
    await this.projectRepository.markFixPassComplete(tenantId, projectId);
  }
}
