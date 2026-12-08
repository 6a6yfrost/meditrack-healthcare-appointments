import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { CreateAppointmentDto } from '../src/appointments/dto/create-appointment.dto';

describe('Appointment API validation', () => {
  it('rejects an invalid appointment payload', async () => {
    const dto = plainToInstance(CreateAppointmentDto, { doctorId: 'not-a-uuid', startTime: 'invalid' });
    const errors = await validate(dto);
    expect(errors.length).toBeGreaterThan(0);
  });
});