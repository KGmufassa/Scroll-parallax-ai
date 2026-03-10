import type { User } from "../../../db/models";
import { pool } from "../../infrastructure/db/pool";

type CreateUserWithTenantInput = {
  tenantName: string;
  email: string;
};

export class UserRepository {
  async findByEmail(email: string): Promise<User | null> {
    const result = await pool.query<User>(
      `SELECT
        id,
        tenant_id as "tenantId",
        email,
        external_auth_id as "externalAuthId",
        created_at as "createdAt",
        updated_at as "updatedAt"
      FROM users
      WHERE email = $1`,
      [email],
    );

    return result.rows[0] ?? null;
  }

  async findById(userId: string): Promise<User | null> {
    const result = await pool.query<User>(
      `SELECT
        id,
        tenant_id as "tenantId",
        email,
        external_auth_id as "externalAuthId",
        created_at as "createdAt",
        updated_at as "updatedAt"
      FROM users
      WHERE id = $1`,
      [userId],
    );

    return result.rows[0] ?? null;
  }

  async createWithTenant(input: CreateUserWithTenantInput): Promise<User> {
    const client = await pool.connect();

    try {
      await client.query("BEGIN");

      const tenantResult = await client.query<{ id: string }>(
        `INSERT INTO tenants (name)
        VALUES ($1)
        RETURNING id`,
        [input.tenantName],
      );

      const tenantId = tenantResult.rows[0]?.id;
      if (!tenantId) {
        throw new Error("Unable to create tenant");
      }

      const userResult = await client.query<User>(
        `INSERT INTO users (tenant_id, email)
        VALUES ($1, $2)
        RETURNING
          id,
          tenant_id as "tenantId",
          email,
          external_auth_id as "externalAuthId",
          created_at as "createdAt",
          updated_at as "updatedAt"`,
        [tenantId, input.email],
      );

      await client.query("COMMIT");
      return userResult.rows[0];
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  }
}
