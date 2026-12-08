export type Role = 'PATIENT' | 'DOCTOR' | 'ADMIN';
export type AppointmentStatus = 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED' | 'REJECTED';

export interface User {
  id: string; fullName: string; email: string; role: Role; createdAt?: string;
}

export interface Specialty {
  id: string; name: string; description?: string | null;
}

export interface Availability {
  id: string; doctorId: string; dayOfWeek: number;
  startTime: string; endTime: string; appointmentDuration: number; isActive: boolean;
}

export interface Doctor {
  id: string; userId: string; specialtyId: string; qualifications: string;
  experience: number; consultationFee: number; biography?: string | null;
  isActive: boolean;
  user?: { id: string; fullName: string; email: string };
  specialty?: Specialty;
  availabilities?: Availability[];
}

export interface UserProfile extends User {
  doctor?: Doctor | null;
}

export interface Appointment {
  id: string; patientId: string; doctorId: string;
  startTime: string; endTime: string; status: AppointmentStatus;
  reason?: string | null; createdAt: string;
  doctor?: Doctor;
  patient?: { id: string; fullName: string; email: string };
}

export interface Notification {
  id: string; userId: string; title: string; message: string;
  isRead: boolean; createdAt: string;
}