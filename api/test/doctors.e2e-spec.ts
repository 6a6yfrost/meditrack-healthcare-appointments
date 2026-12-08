import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { CreateDoctorDto } from '../src/doctors/dto/create-doctor.dto';

describe('Doctor API validation', () => {
  it('rejects an invalid doctor payload', async () => {
    const dto = plainToInstance(CreateDoctorDto, { userId: 'invalid', specialtyId: 'invalid', qualifications: '' });
    const errors = await validate(dto);
    expect(errors.length).toBeGreaterThan(0);
  });
});