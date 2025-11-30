import { CreateUserDTO } from "../dto/create-user.dto.ts";
import { User } from "../user.entity.ts";

export interface IUserService {
  findAll(): Promise<User[]>;
  // findOneById(id: number): Promise<User>;
  create(dto: CreateUserDTO): Promise<void>;
}
