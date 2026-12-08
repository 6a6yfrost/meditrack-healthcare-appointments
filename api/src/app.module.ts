import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { DoctorsModule } from './doctors/doctors.module';
import { AppointmentsModule } from './appointments/appointments.module';
import { AvailabilityModule } from './availability/availability.module';
import { SpecialtiesModule } from './specialities/specialties.module';
import { UsersModule } from './users/users.module';
import { NotificationsModule } from './notifications/notifications.module';
import { AdminModule } from './admin/admin.module';

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    DoctorsModule,
    AppointmentsModule,
    AvailabilityModule,
    SpecialtiesModule,
    UsersModule,
    NotificationsModule,
    AdminModule,
  ],
})
export class AppModule {}