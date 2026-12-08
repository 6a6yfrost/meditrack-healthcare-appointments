import { Body, Controller, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { Role } from '@prisma/client';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Roles } from '../auth/decorators/roles.decorator';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';
import { AppointmentsService } from './appointments.service';

@Controller('appointments')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AppointmentsController {
  constructor(private readonly appointments: AppointmentsService) {}

  @Roles('PATIENT')
  @Post()
  create(@CurrentUser() user: { id: string }, @Body() dto: CreateAppointmentDto) {
    return this.appointments.create(user.id, dto);
  }

  @Roles('PATIENT')
  @Get('my-appointments')
  mine(@CurrentUser() user: { id: string }) { return this.appointments.mine(user.id); }

  @Roles('DOCTOR')
  @Get('doctor')
  doctor(@CurrentUser() user: { id: string }) { return this.appointments.doctorAppointments(user.id); }

  @Get('available-slots/:doctorId')
  availableSlots(@Param('doctorId') doctorId: string, @Query('date') date: string) {
    return this.appointments.availableSlots(doctorId, date);
  }

  @Get(':id')
  get(@CurrentUser() user: { id: string; role: Role }, @Param('id') id: string) {
    return this.appointments.get(id, user.id, user.role);
  }

  @Roles('DOCTOR', 'ADMIN')
  @Patch(':id/status')
  updateStatus(
    @CurrentUser() user: { id: string; role: Role },
    @Param('id') id: string,
    @Body() dto: UpdateAppointmentDto,
  ) {
    return this.appointments.updateStatus(id, dto.status, user.id, user.role);
  }

  @Roles('PATIENT')
  @Patch(':id/cancel')
  cancel(@CurrentUser() user: { id: string; role: Role }, @Param('id') id: string) {
    return this.appointments.updateStatus(id, 'CANCELLED', user.id, user.role);
  }
}