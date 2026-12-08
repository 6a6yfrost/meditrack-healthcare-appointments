import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { RegisterDto } from '../src/auth/dto/register.dto';

describe('Auth API validation', () => {
  it('rejects an invalid registration payload', async () => {
    const dto = plainToInstance(RegisterDto, { fullName: '', email: 'invalid', password: '1', role: 'OTHER' });
    const errors = await validate(dto);
    expect(errors.length).toBeGreaterThan(0);
  });

  it('does not allow public registration as an administrator', async () => {
    const dto = plainToInstance(RegisterDto, {
      fullName: 'New User',
      email: 'new@example.com',
      password: 'Password123',
      role: 'ADMIN',
    });
    const errors = await validate(dto);
    expect(errors.some((error) => error.property === 'role')).toBe(true);
  });
});