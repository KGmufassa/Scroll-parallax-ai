export type Plan = 'free' | 'pro' | 'enterprise';
export type UserRole = 'owner' | 'admin' | 'editor' | 'viewer';
export type ProjectStatus =
  | 'draft'
  | 'queued'
  | 'processing'
  | 'needs_fix'
  | 'ready'
  | 'published'
  | 'failed'
  | 'archived';
export type EditorMode = 'simple' | 'advanced';
export type Visibility = 'private' | 'unlisted' | 'public';
export type GenerationMode = 'fast' | 'balanced' | 'high_quality';
export type GenerationStatus =
  | 'queued'
  | 'processing'
  | 'needs_fix'
  | 'ready'
  | 'failed'
  | 'cancelled';
export type SubscriptionStatus =
  | 'trialing'
  | 'active'
  | 'past_due'
  | 'canceled'
  | 'expired';
export type UsageMetric = 'generation' | 'render_seconds' | 'storage_bytes' | 'publish';

export interface Tenant {
  id: string;
  name: string;
  plan: Plan;
  trialEndsAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  tenantId: string;
  email: string;
  externalAuthId: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface UserRoleMapping {
  id: string;
  tenantId: string;
  userId: string;
  role: UserRole;
  createdAt: string;
  updatedAt: string;
}

export interface Project {
  id: string;
  tenantId: string;
  ownerUserId: string;
  name: string;
  description: string | null;
  status: ProjectStatus;
  editorMode: EditorMode;
  visibility: Visibility;
  checklistStatus: Record<string, boolean>;
  fixPassCompletedAt: string | null;
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectImage {
  id: string;
  tenantId: string;
  projectId: string;
  storageKey: string;
  cdnUrl: string | null;
  mimeType: string;
  fileSizeBytes: number;
  checksum: string | null;
  width: number | null;
  height: number | null;
  sequenceIndex: number;
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface GenerationJob {
  id: string;
  tenantId: string;
  projectId: string;
  mode: GenerationMode;
  status: GenerationStatus;
  providerName: string | null;
  providerModel: string | null;
  providerExternalJobId: string | null;
  providerMetadata: Record<string, unknown>;
  errorCode: string | null;
  errorMessage: string | null;
  queuedAt: string;
  startedAt: string | null;
  completedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface SceneConfig {
  id: string;
  tenantId: string;
  projectId: string;
  generationJobId: string | null;
  sceneVersion: number;
  sequenceIndex: number;
  config: Record<string, unknown>;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PublishedLink {
  id: string;
  tenantId: string;
  projectId: string;
  slug: string;
  visibility: Extract<Visibility, 'unlisted' | 'public'>;
  publishedAt: string;
  unpublishedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Subscription {
  id: string;
  tenantId: string;
  providerCustomerId: string | null;
  providerSubscriptionId: string | null;
  plan: Plan;
  status: SubscriptionStatus;
  currentPeriodStart: string | null;
  currentPeriodEnd: string | null;
  trialEndsAt: string | null;
  cancelAtPeriodEnd: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface UsageRecord {
  id: string;
  tenantId: string;
  projectId: string | null;
  generationJobId: string | null;
  metricType: UsageMetric;
  amount: number;
  periodKey: string;
  metadata: Record<string, unknown>;
  recordedAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuditLog {
  id: string;
  tenantId: string;
  actorUserId: string | null;
  action: string;
  entityType: string;
  entityId: string | null;
  metadata: Record<string, unknown>;
  createdAt: string;
}
