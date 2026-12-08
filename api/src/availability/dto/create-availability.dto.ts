import { IsBoolean, IsInt, IsOptional, IsString, IsUUID, Max, Min } from 'class-validator';

export class CreateAvailabilityDto {
  @IsUUID()
  doctorId: string;

  @IsInt()
  @Min(0)
  @Max(6)
  dayOfWeek: number;

  @IsString()
  startTime: string;

  @IsString()
  endTime: string;

  @IsOptional()
  @IsInt()
  @Min(5)
  appointmentDuration?: number;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}