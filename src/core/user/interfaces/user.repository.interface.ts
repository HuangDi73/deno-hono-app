import { User } from "./../user.entity.ts";

export interface IUserRepository {
  findAll(): Promise<User[]>;
  // findOneById(id: number): Promise<User>;
  create(user: User): Promise<void>;
}
