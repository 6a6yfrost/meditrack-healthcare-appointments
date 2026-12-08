import { DoctorsService } from './doctors.service';

describe('DoctorsService', () => {
  it('filters doctors by search parameters', async () => {
    const prisma = {
      doctor: { findMany: jest.fn().mockResolvedValue([]) },
    };
    const service = new DoctorsService(prisma as any);

    await service.findAll({ q: 'Sarah', specialtyId: 'spec-1' });
    expect(prisma.doctor.findMany).toHaveBeenCalledWith(expect.objectContaining({
      where: expect.objectContaining({ specialtyId: 'spec-1' }),
    }));
  });
});