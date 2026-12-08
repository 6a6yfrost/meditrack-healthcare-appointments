import { NotFoundException } from '@nestjs/common';
import { Role } from '@prisma/client';
import { AvailabilityService } from './availability.service';

describe('AvailabilityService', () => {
  it('prevents a doctor from creating availability for another doctor', async () => {
    const create = jest.fn();
    const prisma = {
      doctor: { findUnique: jest.fn().mockResolvedValue({ id: 'doctor-owner' }) },
      availability: { create },
    };
    const service = new AvailabilityService(prisma as any);

    await expect(service.create({
      doctorId: 'doctor-other',
      dayOfWeek: 1,
      startTime: '09:00',
      endTime: '17:00',
    }, 'doctor-user', Role.DOCTOR)).rejects.toBeInstanceOf(NotFoundException);
    expect(create).not.toHaveBeenCalled();
  });

  it('prevents a doctor from modifying another doctor’s availability', async () => {
    const update = jest.fn();
    const prisma = {
      availability: {
        findFirst: jest.fn().mockResolvedValue(null),
        update,
      },
    };
    const service = new AvailabilityService(prisma as any);

    await expect(service.update('availability-other', { startTime: '10:00' }, 'doctor-user', Role.DOCTOR))
      .rejects.toBeInstanceOf(NotFoundException);
    expect(update).not.toHaveBeenCalled();
  });
});
