import crypto from "node:crypto";
import type { PublishedLink } from "../../db/models";
import { AppError } from "../core/errors";
import { PublishedLinkRepository } from "./repositories/publishedLinkRepository";

export class PublishService {
  constructor(private readonly publishedLinkRepository = new PublishedLinkRepository()) {}

  async publishProject(
    tenantId: string,
    projectId: string,
    visibility: "unlisted" | "public",
  ): Promise<PublishedLink> {
    const slug = crypto.randomBytes(5).toString("hex");

    return this.publishedLinkRepository.publish({
      tenantId,
      projectId,
      slug,
      visibility,
    });
  }

  async unpublishProject(tenantId: string, projectId: string): Promise<void> {
    await this.publishedLinkRepository.unpublish(tenantId, projectId);
  }

  async getPublicLink(slug: string): Promise<PublishedLink> {
    const link = await this.publishedLinkRepository.getPublicBySlug(slug);
    if (!link) {
      throw new AppError("Published link not found", "NOT_FOUND", 404);
    }

    return link;
  }
}
