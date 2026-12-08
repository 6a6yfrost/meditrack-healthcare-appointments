import { AuthService } from './auth.service';

describe('AuthService', () => {
  it('registers a user and returns a signed token', async () => {
    const prisma = {
      user: {
        findUnique: jest.fn().mockResolvedValue(null),
        create: jest.fn().mockResolvedValue({
          id: '1',
          fullName: 'Test User',
          email: 'test@example.com',
          role: 'PATIENT',
          passwordHash: 'hash',
        }),
      },
    };
    const jwt = { sign: jest.fn().mockReturnValue('token') };
    const service = new AuthService(prisma as any, jwt as any);

    await expect(service.register({
      fullName: 'Test User',
      email: 'Test@Example.com',
      password: 'Password1',
      role: 'PATIENT',
    })).resolves.toEqual(expect.objectContaining({ token: 'token', user: expect.objectContaining({ email: 'test@example.com' }) }));
  });
});