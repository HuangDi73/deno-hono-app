import { hash } from "@felix/bcrypt";

export class User {
  id?: number;
  private email: string;
  private name: string;
  private password: string | undefined;

  constructor(
    email: string,
    name: string,
    id?: number,
    passwordHash?: string,
  ) {
    this.id = id;
    this.email = email;
    this.name = name;
    if (passwordHash) {
      this.password = passwordHash;
    }
  }

  public getEmail(): string {
    return this.email;
  }

  public getName(): string {
    return this.name;
  }

  getPassword(): string | undefined {
    return this.password;
  }

  public async setPassword(pass: string): Promise<void> {
    const start = performance.now();
    this.password = await hash(pass);
    const end = performance.now();
    console.log(`Hashing took ${end - start} ms`);
  }
}
