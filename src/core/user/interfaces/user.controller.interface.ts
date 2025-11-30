import { Context, Next } from "@hono/hono";

export interface IUserController {
  findAll(c: Context, next: Next): void;
  findOneById(ctx: Context, next: Next): void;
  create(ctx: Context): void;
}
