import { IsBoolean, IsInt, IsNumber, IsOptional, IsString, IsUUID, Min } from 'class-validator';

export class CreateDoctorDto {
  @IsUUID()
  userId: string;

  @IsUUID()
  specialtyId: string;

  @IsString()
  qualifications: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  experience?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  consultationFee?: number;

  @IsOptional()
  @IsString()
  biography?: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}