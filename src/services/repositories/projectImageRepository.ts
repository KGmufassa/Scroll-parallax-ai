import type { ProjectImage } from "../../../db/models";
import { pool } from "../../infrastructure/db/pool";

type AddImageInput = {
  tenantId: string;
  projectId: string;
  storageKey: string;
  mimeType: string;
  fileSizeBytes: number;
  sequenceIndex: number;
};

export class ProjectImageRepository {
  async addImage(input: AddImageInput): Promise<ProjectImage> {
    const result = await pool.query<ProjectImage>(
      `INSERT INTO project_images (tenant_id, project_id, storage_key, mime_type, file_size_bytes, sequence_index)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING
        id,
        tenant_id as "tenantId",
        project_id as "projectId",
        storage_key as "storageKey",
        cdn_url as "cdnUrl",
        mime_type as "mimeType",
        file_size_bytes as "fileSizeBytes",
        checksum,
        width,
        height,
        sequence_index as "sequenceIndex",
        deleted_at as "deletedAt",
        created_at as "createdAt",
        updated_at as "updatedAt"`,
      [
        input.tenantId,
        input.projectId,
        input.storageKey,
        input.mimeType,
        input.fileSizeBytes,
        input.sequenceIndex,
      ],
    );

    return result.rows[0];
  }

  async reorder(tenantId: string, projectId: string, sequence: Array<{ imageId: string; sequenceIndex: number }>): Promise<void> {
    await pool.query("BEGIN");
    try {
      for (const item of sequence) {
        await pool.query(
          `UPDATE project_images
          SET sequence_index = $1, updated_at = NOW()
          WHERE id = $2 AND project_id = $3 AND tenant_id = $4`,
          [item.sequenceIndex, item.imageId, projectId, tenantId],
        );
      }
      await pool.query("COMMIT");
    } catch (error) {
      await pool.query("ROLLBACK");
      throw error;
    }
  }
}
