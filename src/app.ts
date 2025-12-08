import { UserController } from "./core/user/user.controller.ts";
import { inject, injectable } from "@needle-di/core";
import { ExceptionFilter } from "./common/exceptions/exception.filter.ts";
import { LoggerService } from "./common/logger/logger.service.ts";
import { Hono } from "@hono/hono";
import { logger } from "@hono/hono/logger";

@injectable()
export class App {
  private app: Hono;
  private port: number;

  constructor(
    private readonly userController = inject(UserController),
    private readonly exceptionFilter = inject(ExceptionFilter),
    private readonly loggerService = inject(LoggerService),
  ) {
    this.app = new Hono();
    this.port = 3000;
  }

  private useMiddlewares(): void {
    this.app.use(logger());
  }

  private useRoutes(): void {
    this.app.route("/api", this.userController.router);
  }

  private useExceptionFilters(): void {
    this.app.use(this.exceptionFilter.catch.bind(this.exceptionFilter.catch));
  }

  public init(): void {
    this.useMiddlewares();
    this.useExceptionFilters();
    this.useRoutes();
    Deno.serve({
      port: this.port,
      onListen: () => {
        this.loggerService.log(
          `Server is running on http://localhost:${this.port}`,
        );
      },
    }, this.app.fetch);
  }
}
