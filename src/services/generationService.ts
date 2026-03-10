import type { GenerationJob, GenerationMode } from "../../db/models";
import { AppError } from "../core/errors";
import { GenerationJobRepository } from "./repositories/generationJobRepository";

export class GenerationService {
  constructor(private readonly generationJobRepository = new GenerationJobRepository()) {}

  async enqueueGeneration(tenantId: string, projectId: string, mode: GenerationMode): Promise<GenerationJob> {
    return this.generationJobRepository.createQueued(tenantId, projectId, mode);
  }

  async getJob(tenantId: string, jobId: string): Promise<GenerationJob> {
    const job = await this.generationJobRepository.findById(tenantId, jobId);
    if (!job) {
      throw new AppError("Generation job not found", "NOT_FOUND", 404);
    }

    return job;
  }
}
