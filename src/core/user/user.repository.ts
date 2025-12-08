import { IUserRepository } from "./interfaces/user.repository.interface.ts";
import { inject, injectable } from "@needle-di/core";
import { DB } from "../../lib/db/db.ts";
import { User } from "./user.entity.ts";
import { HTTPException } from "@hono/hono/http-exception";

@injectable()
export class UserRepository implements IUserRepository {
  constructor(
    private readonly db = inject(DB),
  ) {}

  async findAll(): Promise<User[]> {
    return await this.mapUsers();
  }

  async findOneById(id: number): Promise<User> {
    const users: User[] = await this.mapUsers();
    const user: User | undefined = users.find((u: User) => u.id === id);

    if (!user) {
      throw new HTTPException(404, { message: "user not found" });
    }
    return user;
  }

  async create(user: User): Promise<void> {
    await this.db.runQuery<[string, string, string]>(
      `INSERT INTO users (email, name, password) VALUES ($1, $2, $3)`,
      [user.getEmail(), user.getName(), user.getPassword()],
    );
  }

  async mapUsers(): Promise<User[]> {
    const users: User[] = [];

    const result = await this.db.runQuery<
      { id: number; email: string; name: string }
    >(`SELECT * FROM users`);

    for (const row of result.rows) {
      const user = new User(row.email, row.name, row.id);
      users.push(user);
    }
    return users;
  }
}
