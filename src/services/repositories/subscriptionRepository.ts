import type { Subscription } from "../../../db/models";
import { pool } from "../../infrastructure/db/pool";

export class SubscriptionRepository {
  async findByTenant(tenantId: string): Promise<Subscription | null> {
    const result = await pool.query<Subscription>(
      `SELECT
        id,
        tenant_id as "tenantId",
        provider_customer_id as "providerCustomerId",
        provider_subscription_id as "providerSubscriptionId",
        plan,
        status,
        current_period_start as "currentPeriodStart",
        current_period_end as "currentPeriodEnd",
        trial_ends_at as "trialEndsAt",
        cancel_at_period_end as "cancelAtPeriodEnd",
        created_at as "createdAt",
        updated_at as "updatedAt"
      FROM subscriptions
      WHERE tenant_id = $1`,
      [tenantId],
    );

    return result.rows[0] ?? null;
  }
}
