import { SubscriptionRepository } from "./repositories/subscriptionRepository";
import { UsageRepository } from "./repositories/usageRepository";

export class BillingService {
  constructor(
    private readonly subscriptionRepository = new SubscriptionRepository(),
    private readonly usageRepository = new UsageRepository(),
  ) {}

  async getEntitlements(tenantId: string): Promise<{
    subscription: unknown;
    usage: unknown;
  }> {
    const periodKey = new Date().toISOString().slice(0, 7).replace("-", "");
    const [subscription, usage] = await Promise.all([
      this.subscriptionRepository.findByTenant(tenantId),
      this.usageRepository.listByTenantAndPeriod(tenantId, periodKey),
    ]);

    return {
      subscription,
      usage,
    };
  }
}
