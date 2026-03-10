import type { GenerationJob, GenerationMode, GenerationStatus } from "../../../db/models";
import { pool } from "../../infrastructure/db/pool";

export class GenerationJobRepository {
  async createQueued(tenantId: string, projectId: string, mode: GenerationMode): Promise<GenerationJob> {
    const result = await pool.query<GenerationJob>(
      `INSERT INTO generation_jobs (tenant_id, project_id, mode, status)
      VALUES ($1, $2, $3, 'queued')
      RETURNING
        id,
        tenant_id as "tenantId",
        project_id as "projectId",
        mode,
        status,
        provider_name as "providerName",
        provider_model as "providerModel",
        provider_external_job_id as "providerExternalJobId",
        provider_metadata as "providerMetadata",
        error_code as "errorCode",
        error_message as "errorMessage",
        queued_at as "queuedAt",
        started_at as "startedAt",
        completed_at as "completedAt",
        created_at as "createdAt",
        updated_at as "updatedAt"`,
      [tenantId, projectId, mode],
    );

    return result.rows[0];
  }

  async findById(tenantId: string, jobId: string): Promise<GenerationJob | null> {
    const result = await pool.query<GenerationJob>(
      `SELECT
        id,
        tenant_id as "tenantId",
        project_id as "projectId",
        mode,
        status,
        provider_name as "providerName",
        provider_model as "providerModel",
        provider_external_job_id as "providerExternalJobId",
        provider_metadata as "providerMetadata",
        error_code as "errorCode",
        error_message as "errorMessage",
        queued_at as "queuedAt",
        started_at as "startedAt",
        completed_at as "completedAt",
        created_at as "createdAt",
        updated_at as "updatedAt"
      FROM generation_jobs
      WHERE id = $1 AND tenant_id = $2`,
      [jobId, tenantId],
    );

    return result.rows[0] ?? null;
  }

  async updateStatus(tenantId: string, jobId: string, status: GenerationStatus): Promise<void> {
    await pool.query(
      `UPDATE generation_jobs
      SET status = $1, updated_at = NOW(), completed_at = CASE WHEN $1 IN ('ready', 'failed', 'cancelled', 'needs_fix') THEN NOW() ELSE completed_at END
      WHERE id = $2 AND tenant_id = $3`,
      [status, jobId, tenantId],
    );
  }
}
