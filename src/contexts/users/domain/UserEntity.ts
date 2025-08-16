/**
 * Domain entity for User.
 * Enforces business invariants (e.g., valid email).
 */
export class UserEntity {
  id?: string;
  email: string;
  password: string;
  name?: string;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;

  constructor(data: {
    id?: string;
    email: string;
    password: string;
    name?: string;
    isDeleted?: boolean;
    createdAt?: Date;
    updatedAt?: Date;
  }) {
    // Simple email format validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      throw new Error('Invalid email format');
    }
    this.id = data.id;
    this.email = data.email;
    this.password = data.password;
    this.name = data.name;
    this.isDeleted = data.isDeleted ?? false;
    this.createdAt = data.createdAt ?? new Date();
    this.updatedAt = data.updatedAt ?? new Date();
  }
}
