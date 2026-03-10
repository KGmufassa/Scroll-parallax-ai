declare module "pg" {
  export interface PoolClient {
    query<T = unknown>(text: string, values?: unknown[]): Promise<{ rows: T[] }>;
    release(): void;
  }

  export class Pool {
    constructor(config?: { connectionString?: string });
    query<T = unknown>(text: string, values?: unknown[]): Promise<{ rows: T[] }>;
    connect(): Promise<PoolClient>;
  }
}
