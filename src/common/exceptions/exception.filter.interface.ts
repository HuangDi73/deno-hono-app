import { Context, Next } from "@hono/hono";

export interface IExceptionFilter {
  catch(c: Context, next: Next): void;
}
