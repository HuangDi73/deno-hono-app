import { IControllerRoute } from "./interfaces/route.interface.ts";
import { ILoggerService } from "./interfaces/logger.service.interface.ts";
import { Hono } from "@hono/hono";

export abstract class BaseController {
  private readonly _router: Hono;

  constructor(
    private basePath: string,
    private readonly logger: ILoggerService,
  ) {
    this._router = new Hono().basePath(basePath);
  }

  public get router(): Hono {
    return this._router;
  }

  protected bindRoutes(routes: IControllerRoute[]): void {
    for (const route of routes) {
      this.logger.log(
        `Endpoint initialized: [${route.method.toUpperCase()}] ${
          this.basePath + route.path
        }`,
      );
      const middlwares = route.middlewares?.map((m) => m.execute.bind(m)) ?? [];
      const handleFunc = route.handler.bind(this);
      const pipes = [...middlwares, handleFunc];
      this.router[route.method](route.path, ...pipes);
    }
  }
}
