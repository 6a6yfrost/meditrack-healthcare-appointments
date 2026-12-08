import { Body, Controller, Delete, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { Role } from '@prisma/client';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Roles } from '../auth/decorators/roles.decorator';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { CreateAvailabilityDto } from './dto/create-availability.dto';
import { UpdateAvailabilityDto } from './dto/update-availability.dto';
import { AvailabilityService } from './availability.service';

@Controller('availability')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AvailabilityController {
  constructor(private readonly availability: AvailabilityService) {}

  @Post()
  @Roles('DOCTOR', 'ADMIN')
  create(@CurrentUser() user: { id: string; role: Role }, @Body() dto: CreateAvailabilityDto) {
    return this.availability.create(dto, user.id, user.role);
  }

  @Patch(':id')
  @Roles('DOCTOR', 'ADMIN')
  update(
    @CurrentUser() user: { id: string; role: Role },
    @Param('id') id: string,
    @Body() dto: UpdateAvailabilityDto,
  ) {
    return this.availability.update(id, dto, user.id, user.role);
  }

  @Delete(':id')
  @Roles('DOCTOR', 'ADMIN')
  remove(@CurrentUser() user: { id: string; role: Role }, @Param('id') id: string) {
    return this.availability.remove(id, user.id, user.role);
  }
}