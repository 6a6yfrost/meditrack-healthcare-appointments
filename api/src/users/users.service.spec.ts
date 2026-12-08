import { UsersService } from './users.service';

describe('UsersService', () => {
  it('normalizes email updates and updates the requested user', async () => {
    const prisma = {
      user: { update: jest.fn().mockResolvedValue({ id: '1', email: 'test@example.com' }) },
    };
    const service = new UsersService(prisma as any);

    await service.update('1', { fullName: 'Test', email: 'Test@Example.com' });
    expect(prisma.user.update).toHaveBeenCalledWith({
      where: { id: '1' },
      data: { fullName: 'Test', email: 'test@example.com' },
      select: { id: true, fullName: true, email: true, role: true, createdAt: true },
    });
  });
});