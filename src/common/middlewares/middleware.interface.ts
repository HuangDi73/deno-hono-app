import { Context, Next } from "@hono/hono";

export interface IMiddleware {
  execute(c: Context, next: Next): Promise<void>;
}
