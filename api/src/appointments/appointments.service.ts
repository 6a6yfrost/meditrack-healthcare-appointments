import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Role } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';

@Injectable()
export class AppointmentsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(patientId: string, dto: CreateAppointmentDto) {
    const doctor = await this.prisma.doctor.findUnique({
      where: { id: dto.doctorId },
      include: { availabilities: true },
    });
    if (!doctor || !doctor.isActive) throw new BadRequestException('Doctor is not available');

    const start = new Date(dto.startTime);
    if (Number.isNaN(start.getTime()) || start <= new Date()) {
      throw new BadRequestException('Appointment time must be in the future');
    }
    const availability = doctor.availabilities.find((a) =>
      a.isActive && a.dayOfWeek === start.getDay(),
    );
    if (!availability) throw new BadRequestException('Doctor is unavailable at this time');

    const startMinutes = start.getHours() * 60 + start.getMinutes();
    const [openHour, openMinute] = availability.startTime.split(':').map(Number);
    const [closeHour, closeMinute] = availability.endTime.split(':').map(Number);
    const end = new Date(start.getTime() + availability.appointmentDuration * 60_000);
    const endMinutes = end.getHours() * 60 + end.getMinutes();
    if (startMinutes < openHour * 60 + openMinute || endMinutes > closeHour * 60 + closeMinute) {
      throw new BadRequestException('Appointment is outside doctor availability');
    }

    const conflict = await this.prisma.appointment.findFirst({
      where: {
        doctorId: dto.doctorId,
        status: { notIn: ['CANCELLED', 'REJECTED'] },
        startTime: { lt: end },
        endTime: { gt: start },
      },
    });
    if (conflict) throw new BadRequestException('This appointment slot is already booked');

    const appointment = await this.prisma.appointment.create({
      data: { patientId, doctorId: dto.doctorId, startTime: start, endTime: end, reason: dto.reason },
      include: {
        doctor: {
          include: { user: { select: { id: true, fullName: true, email: true } }, specialty: true },
        },
        patient: { select: { id: true, fullName: true, email: true } },
      },
    });
    await this.prisma.notification.create({
      data: {
        userId: doctor.userId,
        title: 'New appointment',
        message: 'A patient has booked an appointment.',
      },
    });
    return appointment;
  }

  mine(userId: string) {
    return this.prisma.appointment.findMany({
      where: { patientId: userId },
      include: {
        doctor: {
          include: { user: { select: { id: true, fullName: true, email: true } }, specialty: true },
        },
      },
      orderBy: { startTime: 'desc' },
    });
  }

  doctorAppointments(userId: string) {
    return this.prisma.appointment.findMany({
      where: { doctor: { userId } },
      include: {
        patient: { select: { id: true, fullName: true, email: true } },
        doctor: {
          include: {
            user: { select: { id: true, fullName: true, email: true } },
            specialty: true,
          },
        },
      },
      orderBy: { startTime: 'desc' },
    });
  }

  async get(id: string, userId: string, role: Role) {
    const appointment = await this.prisma.appointment.findUnique({
      where: { id },
      include: {
        patient: { select: { id: true, fullName: true, email: true } },
        doctor: {
          include: { user: { select: { id: true, fullName: true, email: true } }, specialty: true },
        },
      },
    });
    if (!appointment) throw new NotFoundException('Appointment not found');
    const isOwner = role === Role.ADMIN
      || (role === Role.PATIENT && appointment.patientId === userId)
      || (role === Role.DOCTOR && appointment.doctor.userId === userId);
    if (!isOwner) throw new NotFoundException('Appointment not found');
    return appointment;
  }

  async updateStatus(
    id: string,
    status: 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED' | 'REJECTED',
    userId: string,
    role: Role,
  ) {
    const appointment = await this.get(id, userId, role);
    const patientCanCancel = role === Role.PATIENT
      && status === 'CANCELLED'
      && ['PENDING', 'CONFIRMED'].includes(appointment.status);
    const doctorCanUpdate = role === Role.DOCTOR
      && ((appointment.status === 'PENDING' && ['CONFIRMED', 'REJECTED'].includes(status))
        || (appointment.status === 'CONFIRMED' && status === 'COMPLETED'));
    if (role !== Role.ADMIN && !patientCanCancel && !doctorCanUpdate) {
      throw new BadRequestException('This appointment status cannot be changed by this user');
    }

    return this.prisma.appointment.update({
      where: { id },
      data: { status },
      include: {
        patient: { select: { id: true, fullName: true, email: true } },
        doctor: {
          include: { user: { select: { id: true, fullName: true, email: true } }, specialty: true },
        },
      },
    });
  }

  async availableSlots(doctorId: string, date: string) {
    const day = new Date(`${date}T00:00:00`);
    if (Number.isNaN(day.getTime())) throw new BadRequestException('Invalid date');
    const doctor = await this.prisma.doctor.findUnique({ where: { id: doctorId }, include: { availabilities: true } });
    if (!doctor) throw new NotFoundException('Doctor not found');
    const availability = doctor.availabilities.find((a) => a.isActive && a.dayOfWeek === day.getDay());
    if (!availability) return [];

    const start = new Date(`${date}T${availability.startTime}:00`);
    const close = new Date(`${date}T${availability.endTime}:00`);
    const appointments = await this.prisma.appointment.findMany({
      where: { doctorId, status: { notIn: ['CANCELLED', 'REJECTED'] }, startTime: { gte: start, lt: close } },
    });
    const slots: { startTime: string; endTime: string }[] = [];
    for (let cursor = start.getTime(); cursor + availability.appointmentDuration * 60_000 <= close.getTime(); cursor += availability.appointmentDuration * 60_000) {
      const slotStart = new Date(cursor);
      const slotEnd = new Date(cursor + availability.appointmentDuration * 60_000);
      const booked = appointments.some((a) => slotStart < a.endTime && slotEnd > a.startTime);
      if (!booked && slotStart > new Date()) slots.push({ startTime: slotStart.toISOString(), endTime: slotEnd.toISOString() });
    }
    return slots;
  }
}