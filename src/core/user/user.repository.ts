import { IUserRepository } from "./interfaces/user.repository.interface.ts";
import { inject, injectable } from "@needle-di/core";
import { DB } from "../../lib/db/db.ts";
import { User } from "./user.entity.ts";

@injectable()
export class UserRepository implements IUserRepository {
  constructor(
    private readonly db = inject(DB),
  ) {}

  async findAll(): Promise<User[]> {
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

  // findOneById(id: number): Promise<User> {
  //   return
  // }

  async create(user: User): Promise<void> {
    await this.db.runQuery<[string, string, string]>(
      `INSERT INTO users (email, name, password) VALUES ($1, $2, $3)`,
      [user.getEmail(), user.getName(), user.getPassword()],
    );
  }
}
