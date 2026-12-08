import { Injectable, NotFoundException } from '@nestjs/common';
import { Role } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAvailabilityDto } from './dto/create-availability.dto';
import { UpdateAvailabilityDto } from './dto/update-availability.dto';

@Injectable()
export class AvailabilityService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateAvailabilityDto, userId: string, role: Role) {
    if (role !== Role.ADMIN) {
      const doctor = await this.prisma.doctor.findUnique({
        where: { userId },
        select: { id: true },
      });
      if (!doctor || doctor.id !== dto.doctorId) {
        throw new NotFoundException('Doctor profile not found');
      }
    }
    return this.prisma.availability.create({ data: dto });
  }

  async update(id: string, dto: UpdateAvailabilityDto, userId: string, role: Role) {
    await this.ensure(id, userId, role);
    return this.prisma.availability.update({ where: { id }, data: dto });
  }

  async remove(id: string, userId: string, role: Role) {
    await this.ensure(id, userId, role);
    return this.prisma.availability.delete({ where: { id } });
  }

  private async ensure(id: string, userId: string, role: Role) {
    const availability = await this.prisma.availability.findFirst({
      where: {
        id,
        ...(role === Role.ADMIN ? {} : { doctor: { userId } }),
      },
      select: { id: true },
    });
    if (!availability) {
      throw new NotFoundException('Availability not found');
    }
  }
}