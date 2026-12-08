import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateDoctorDto } from './dto/create-doctor.dto';
import { CreateDoctorProfileDto } from './dto/create-doctor-profile.dto';
import { UpdateDoctorProfileDto } from './dto/update-doctor-profile.dto';
import { UpdateDoctorDto } from './dto/update-doctor.dto';

@Injectable()
export class DoctorsService {
  constructor(private readonly prisma: PrismaService) {}

  findAll(params: { q?: string; specialtyId?: string }) {
    return this.prisma.doctor.findMany({
      where: {
        isActive: true,
        ...(params.specialtyId ? { specialtyId: params.specialtyId } : {}),
        ...(params.q ? { user: { fullName: { contains: params.q, mode: 'insensitive' } } } : {}),
      },
      include: { user: { select: { id: true, fullName: true, email: true } }, specialty: true, availabilities: true },
    });
  }

  async findOne(id: string) {
    const doctor = await this.prisma.doctor.findUnique({
      where: { id },
      include: { user: { select: { id: true, fullName: true, email: true } }, specialty: true, availabilities: true },
    });
    if (!doctor) throw new NotFoundException('Doctor not found');
    return doctor;
  }

  create(dto: CreateDoctorDto) {
    return this.prisma.doctor.create({
      data: dto,
      include: {
        user: { select: { id: true, fullName: true, email: true } },
        specialty: true,
      },
    });
  }

  async createForUser(userId: string, dto: CreateDoctorProfileDto) {
    const existing = await this.prisma.doctor.findUnique({ where: { userId }, select: { id: true } });
    if (existing) throw new ConflictException('Doctor profile already exists');
    return this.prisma.doctor.create({
      data: { ...dto, userId },
      include: {
        user: { select: { id: true, fullName: true, email: true } },
        specialty: true,
      },
    });
  }

  async update(id: string, dto: UpdateDoctorDto) {
    await this.findOne(id);
    return this.prisma.doctor.update({
      where: { id },
      data: dto,
      include: {
        user: { select: { id: true, fullName: true, email: true } },
        specialty: true,
      },
    });
  }

  async updateForUser(userId: string, dto: UpdateDoctorProfileDto) {
    const doctor = await this.prisma.doctor.findUnique({ where: { userId }, select: { id: true } });
    if (!doctor) throw new NotFoundException('Doctor profile not found');
    return this.prisma.doctor.update({
      where: { id: doctor.id },
      data: dto,
      include: {
        user: { select: { id: true, fullName: true, email: true } },
        specialty: true,
      },
    });
  }

  async deactivate(id: string) {
    await this.findOne(id);
    return this.prisma.doctor.update({ where: { id }, data: { isActive: false } });
  }
}