import type { SceneConfig } from "../../../db/models";
import { pool } from "../../infrastructure/db/pool";

export class SceneConfigRepository {
  async listByProject(tenantId: string, projectId: string): Promise<SceneConfig[]> {
    const result = await pool.query<SceneConfig>(
      `SELECT
        id,
        tenant_id as "tenantId",
        project_id as "projectId",
        generation_job_id as "generationJobId",
        scene_version as "sceneVersion",
        sequence_index as "sequenceIndex",
        config,
        is_active as "isActive",
        created_at as "createdAt",
        updated_at as "updatedAt"
      FROM scene_configs
      WHERE tenant_id = $1 AND project_id = $2
      ORDER BY sequence_index ASC`,
      [tenantId, projectId],
    );

    return result.rows;
  }
}
