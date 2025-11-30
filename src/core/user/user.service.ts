import { CreateUserDTO } from "./dto/create-user.dto.ts";
import { UserRepository } from "./user.repository.ts";
import { inject, injectable } from "@needle-di/core";
import { User } from "./user.entity.ts";
import { IUserService } from "./interfaces/user.service.interface.ts";

@injectable()
export class UserService implements IUserService {
  constructor(
    private readonly userRepository = inject(UserRepository),
  ) {}

  async findAll(): Promise<User[]> {
    return await this.userRepository.findAll();
  }

  // async findOneById(id: number): Promise<User> {
  //   return await this.userRepository.findOneById(id);
  // }

  async create(dto: CreateUserDTO): Promise<void> {
    const user = new User(dto.email, dto.name);
    await user.setPassword(dto.password);
    return await this.userRepository.create(user);
  }
}
