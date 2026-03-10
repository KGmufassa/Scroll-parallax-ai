import type { Project } from "../../../db/models";
import { pool } from "../../infrastructure/db/pool";

type NewProjectInput = {
  tenantId: string;
  ownerUserId: string;
  name: string;
  description?: string;
  editorMode?: "simple" | "advanced";
  visibility?: "private" | "unlisted" | "public";
};

export class ProjectRepository {
  async listByTenant(tenantId: string): Promise<Project[]> {
    const result = await pool.query<Project>(
      `SELECT
        id,
        tenant_id as "tenantId",
        owner_user_id as "ownerUserId",
        name,
        description,
        status,
        editor_mode as "editorMode",
        visibility,
        checklist_status as "checklistStatus",
        fix_pass_completed_at as "fixPassCompletedAt",
        deleted_at as "deletedAt",
        created_at as "createdAt",
        updated_at as "updatedAt"
      FROM projects
      WHERE tenant_id = $1 AND deleted_at IS NULL
      ORDER BY created_at DESC`,
      [tenantId],
    );

    return result.rows;
  }

  async create(input: NewProjectInput): Promise<Project> {
    const result = await pool.query<Project>(
      `INSERT INTO projects (tenant_id, owner_user_id, name, description, editor_mode, visibility)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING
        id,
        tenant_id as "tenantId",
        owner_user_id as "ownerUserId",
        name,
        description,
        status,
        editor_mode as "editorMode",
        visibility,
        checklist_status as "checklistStatus",
        fix_pass_completed_at as "fixPassCompletedAt",
        deleted_at as "deletedAt",
        created_at as "createdAt",
        updated_at as "updatedAt"`,
      [
        input.tenantId,
        input.ownerUserId,
        input.name,
        input.description ?? null,
        input.editorMode ?? "simple",
        input.visibility ?? "private",
      ],
    );

    return result.rows[0];
  }

  async markFixPassComplete(tenantId: string, projectId: string): Promise<void> {
    await pool.query(
      `UPDATE projects
      SET fix_pass_completed_at = NOW(), updated_at = NOW()
      WHERE id = $1 AND tenant_id = $2`,
      [projectId, tenantId],
    );
  }
}
