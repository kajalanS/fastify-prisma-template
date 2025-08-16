import { UserEntity } from '../../domain/UserEntity';

describe('UserEntity', () => {
  it('should throw for invalid email', () => {
    expect(
      () => new UserEntity({ email: 'invalid-email', password: 'pass', name: 'Test' })
    ).toThrow('Invalid email format');
  });

  it('should create entity with valid data', () => {
    const entity = new UserEntity({
      email: 'user@example.com',
      password: 'secret',
      name: 'User'
    });
    expect(entity.email).toBe('user@example.com');
    expect(entity.name).toBe('User');
    expect(entity.isDeleted).toBe(false);
  });
});
