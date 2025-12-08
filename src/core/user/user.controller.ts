import { UserService } from "./user.service.ts";
import { CreateUserDTO } from "./dto/create-user.dto.ts";
import { LoggerService } from "./../../common/logger/logger.service.ts";
import { inject, injectable } from "@needle-di/core";
import { BaseController } from "../../common/controllers/base.controller.ts";
import { IUserController } from "./interfaces/user.controller.interface.ts";
import { Context } from "@hono/hono";

@injectable()
export class UserController extends BaseController implements IUserController {
  constructor(
    private readonly loggerService = inject(LoggerService),
    private readonly userService = inject(UserService),
  ) {
    super(
      "/users",
      loggerService,
    );
    this.bindRoutes([
      { method: "get", path: "", handler: this.findAll },
      { method: "get", path: "/:id", handler: this.findOneById },
      { method: "post", path: "", handler: this.create },
    ]);
  }

  public async findAll(c: Context): Promise<Response> {
    const users = await this.userService.findAll();
    return c.json(users);
  }

  public async findOneById(c: Context): Promise<Response> {
    const user = await this.userService.findOneById(Number(c.req.param("id")));
    return c.json(user);
  }

  async create(c: Context): Promise<Response> {
    const body = await c.req.json();
    const data = body as CreateUserDTO;

    await this.userService.create(data);

    c.status(201);
    return c.json({ message: "created" });
  }
}
