import { AppointmentsService } from './appointments.service';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import { Role } from '@prisma/client';

describe('AppointmentsService', () => {
  it('returns an empty slot list when the doctor has no availability', async () => {
    const prisma = {
      doctor: { findUnique: jest.fn().mockResolvedValue({ id: 'doctor-1', availabilities: [] }) },
    };
    const service = new AppointmentsService(prisma as any);

    await expect(service.availableSlots('doctor-1', '2026-12-10')).resolves.toEqual([]);
  });

  it('returns only safe patient profile fields for a doctor’s appointments', async () => {
    const findMany = jest.fn().mockResolvedValue([]);
    const prisma = { appointment: { findMany } };
    const service = new AppointmentsService(prisma as any);

    await service.doctorAppointments('doctor-user-1');

    expect(findMany).toHaveBeenCalledWith(expect.objectContaining({
      where: { doctor: { userId: 'doctor-user-1' } },
      include: expect.objectContaining({
        patient: { select: { id: true, fullName: true, email: true } },
      }),
    }));
  });

  it('does not disclose another patient’s appointment', async () => {
    const prisma = {
      appointment: {
        findUnique: jest.fn().mockResolvedValue({
          id: 'appointment-1',
          patientId: 'patient-owner',
          doctor: { userId: 'doctor-owner' },
        }),
      },
    };
    const service = new AppointmentsService(prisma as any);

    await expect(service.get('appointment-1', 'different-patient', Role.PATIENT))
      .rejects.toBeInstanceOf(NotFoundException);
  });

  it('rejects doctor status changes that do not match the appointment workflow', async () => {
    const prisma = {
      appointment: {
        findUnique: jest.fn().mockResolvedValue({
          id: 'appointment-1',
          patientId: 'patient-1',
          status: 'PENDING',
          doctor: { userId: 'doctor-1' },
        }),
        update: jest.fn(),
      },
    };
    const service = new AppointmentsService(prisma as any);

    await expect(service.updateStatus('appointment-1', 'COMPLETED', 'doctor-1', Role.DOCTOR))
      .rejects.toBeInstanceOf(BadRequestException);
    expect(prisma.appointment.update).not.toHaveBeenCalled();
  });
});