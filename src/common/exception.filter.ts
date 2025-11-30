import { injectable } from "@needle-di/core";
import { IExceptionFilter } from "./interfaces/exception.filter.interface.ts";
import { Context, Next } from "@hono/hono";
import { HTTPException } from "@hono/hono/http-exception";

@injectable()
export class ExceptionFilter implements IExceptionFilter {
  public async catch(c: Context, next: Next): Promise<void> {
    try {
      await next();
    } catch (err) {
      let message: string;

      if (err instanceof Error) {
        message = err.message;
      } else {
        message = "An unknown error occurred";
      }

      if (err instanceof HTTPException) {
        c.status(err.status);
      } else {
        c.status(500);
      }

      c.json({ error: message });
    }
  }
}
