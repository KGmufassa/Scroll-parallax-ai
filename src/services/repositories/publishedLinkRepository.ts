import type { PublishedLink } from "../../../db/models";
import { pool } from "../../infrastructure/db/pool";

type PublishInput = {
  tenantId: string;
  projectId: string;
  slug: string;
  visibility: "unlisted" | "public";
};

export class PublishedLinkRepository {
  async publish(input: PublishInput): Promise<PublishedLink> {
    const result = await pool.query<PublishedLink>(
      `INSERT INTO published_links (tenant_id, project_id, slug, visibility)
      VALUES ($1, $2, $3, $4)
      ON CONFLICT (project_id)
      DO UPDATE SET slug = EXCLUDED.slug, visibility = EXCLUDED.visibility, unpublished_at = NULL, updated_at = NOW(), published_at = NOW()
      RETURNING
        id,
        tenant_id as "tenantId",
        project_id as "projectId",
        slug,
        visibility,
        published_at as "publishedAt",
        unpublished_at as "unpublishedAt",
        created_at as "createdAt",
        updated_at as "updatedAt"`,
      [input.tenantId, input.projectId, input.slug, input.visibility],
    );

    return result.rows[0];
  }

  async unpublish(tenantId: string, projectId: string): Promise<void> {
    await pool.query(
      `UPDATE published_links
      SET unpublished_at = NOW(), updated_at = NOW()
      WHERE tenant_id = $1 AND project_id = $2`,
      [tenantId, projectId],
    );
  }

  async getPublicBySlug(slug: string): Promise<PublishedLink | null> {
    const result = await pool.query<PublishedLink>(
      `SELECT
        id,
        tenant_id as "tenantId",
        project_id as "projectId",
        slug,
        visibility,
        published_at as "publishedAt",
        unpublished_at as "unpublishedAt",
        created_at as "createdAt",
        updated_at as "updatedAt"
      FROM published_links
      WHERE slug = $1 AND unpublished_at IS NULL`,
      [slug],
    );

    return result.rows[0] ?? null;
  }
}
