import { PrismaClient } from '@prisma/client';
import { UserEntity } from '../domain/UserEntity';

/**
 * Repository for User, mapping between Prisma models and domain entities.
 */
export class UserRepository {
  constructor(private prisma: PrismaClient) { }

  async findById(id: string): Promise<UserEntity | null> {
    const data = await this.prisma.user.findUnique({
      where: { id, isDeleted: false }
    });
    if (!data) return null;
    return new UserEntity(data);
  }

  async findByEmail(email: string): Promise<UserEntity | null> {
    const data = await this.prisma.user.findUnique({
      where: { email, isDeleted: false }
    });
    if (!data) return null;
    return new UserEntity(data);
  }

  async create(user: UserEntity): Promise<UserEntity> {
    const data = await this.prisma.user.create({
      data: {
        email: user.email,
        password: user.password,
        name: user.name
      }
    });
    return new UserEntity(data);
  }

  async softDelete(id: string): Promise<void> {
    await this.prisma.user.update({
      where: { id },
      data: { isDeleted: true }
    });
  }
}
