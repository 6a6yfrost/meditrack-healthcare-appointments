import { IsIn } from 'class-validator';

export class UpdateAppointmentDto {
  @IsIn(['PENDING', 'CONFIRMED', 'CANCELLED', 'COMPLETED', 'REJECTED'])
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED' | 'REJECTED';
}