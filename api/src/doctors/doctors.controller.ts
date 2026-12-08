import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Roles } from '../auth/decorators/roles.decorator';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { CreateDoctorDto } from './dto/create-doctor.dto';
import { CreateDoctorProfileDto } from './dto/create-doctor-profile.dto';
import { UpdateDoctorProfileDto } from './dto/update-doctor-profile.dto';
import { UpdateDoctorDto } from './dto/update-doctor.dto';
import { DoctorsService } from './doctors.service';

@Controller('doctors')
export class DoctorsController {
  constructor(private readonly doctors: DoctorsService) {}

  @Get()
  findAll(@Query('q') q?: string, @Query('specialtyId') specialtyId?: string) {
    return this.doctors.findAll({ q, specialtyId });
  }

  @Get(':id')
  findOne(@Param('id') id: string) { return this.doctors.findOne(id); }

  @Post('me')
  @Roles('DOCTOR')
  @UseGuards(JwtAuthGuard, RolesGuard)
  createOwnProfile(@CurrentUser() user: { id: string }, @Body() dto: CreateDoctorProfileDto) {
    return this.doctors.createForUser(user.id, dto);
  }

  @Post()
  @Roles('ADMIN')
  @UseGuards(JwtAuthGuard, RolesGuard)
  create(@Body() dto: CreateDoctorDto) { return this.doctors.create(dto); }

  @Patch('me')
  @Roles('DOCTOR')
  @UseGuards(JwtAuthGuard, RolesGuard)
  updateOwnProfile(@CurrentUser() user: { id: string }, @Body() dto: UpdateDoctorProfileDto) {
    return this.doctors.updateForUser(user.id, dto);
  }

  @Patch(':id')
  @Roles('ADMIN')
  @UseGuards(JwtAuthGuard, RolesGuard)
  update(@Param('id') id: string, @Body() dto: UpdateDoctorDto) { return this.doctors.update(id, dto); }

  @Delete(':id')
  @Roles('ADMIN')
  @UseGuards(JwtAuthGuard, RolesGuard)
  deactivate(@Param('id') id: string) { return this.doctors.deactivate(id); }

  @Get(':id/availability')
  availability(@Param('id') id: string) {
    return this.doctors.findOne(id).then((doctor) => doctor.availabilities);
  }
}