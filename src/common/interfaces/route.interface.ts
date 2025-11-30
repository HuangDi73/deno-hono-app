import { Handler, Hono } from "@hono/hono";
import { IMiddleware } from "./middleware.interface.ts";

export interface IControllerRoute {
  method: keyof Pick<Hono, "get" | "post" | "put" | "patch" | "delete">;
  path: string;
  handler: Handler;
  middlewares?: IMiddleware[];
}
