import { injectable } from "@needle-di/core";
import { Pool } from "@db/postgres";

@injectable()
export class DB {
  private db: Pool;

  constructor() {
    this.db = new Pool({
      user: Deno.env.get("DB_USER"),
      database: Deno.env.get("DB_NAME"),
      hostname: Deno.env.get("DB_HOSTNAME"),
      password: Deno.env.get("DB_PASSWORD"),
      port: parseInt(Deno.env.get("DB_PORT")!),
    }, 10);
  }

  async runQuery<T>(
    query: string,
    options?: unknown[] | Record<string, unknown>,
  ) {
    using client = await this.db.connect();
    return await client.queryObject<T>(query, options);
  }
}
