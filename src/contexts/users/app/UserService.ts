import { PrismaClient } from '@prisma/client';
import argon2 from 'argon2';
import { UserRepository } from '../infra/UserRepository';
import { UserEntity } from '../domain/UserEntity';
import { UserDTO } from '../../../shared/dto';

/**
 * Application service for user-related use cases.
 * Handles business logic (hashing password, mapping entities).
 */
export class UserService {
  private repo: UserRepository;

  constructor(prisma: PrismaClient) {
    this.repo = new UserRepository(prisma);
  }

  async createUser(data: { email: string; password: string; name: string }): Promise<UserDTO> {
    // Hash the password before storing
    const hashed = await argon2.hash(data.password);
    const userEntity = new UserEntity({ email: data.email, password: hashed, name: data.name });
    const created = await this.repo.create(userEntity);
    // Return DTO (omit password)
    return {
      id: created.id,
      email: created.email,
      name: created.name,
      createdAt: created.createdAt.toISOString(),
      updatedAt: created.updatedAt.toISOString()
    };
  }

  async getUser(id: string): Promise<UserDTO | null> {
    const user = await this.repo.findById(id);
    if (!user) return null;
    return {
      id: user.id,
      email: user.email,
      name: user.name,
      createdAt: user.createdAt.toISOString(),
      updatedAt: user.updatedAt.toISOString()
    };
  }

  async deleteUser(id: string): Promise<void> {
    await this.repo.softDelete(id);
  }
}
