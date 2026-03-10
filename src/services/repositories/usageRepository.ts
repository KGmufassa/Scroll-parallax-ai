import type { UsageRecord } from "../../../db/models";
import { pool } from "../../infrastructure/db/pool";

export class UsageRepository {
  async listByTenantAndPeriod(tenantId: string, periodKey: string): Promise<UsageRecord[]> {
    const result = await pool.query<UsageRecord>(
      `SELECT
        id,
        tenant_id as "tenantId",
        project_id as "projectId",
        generation_job_id as "generationJobId",
        metric_type as "metricType",
        amount,
        period_key as "periodKey",
        metadata,
        recorded_at as "recordedAt",
        created_at as "createdAt",
        updated_at as "updatedAt"
      FROM usage_records
      WHERE tenant_id = $1 AND period_key = $2`,
      [tenantId, periodKey],
    );

    return result.rows;
  }
}
