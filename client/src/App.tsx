import { Routes, Route, Navigate } from 'react-router-dom';
import { Landing } from './pages/public/Landing';
import { About } from './pages/public/About';
import { DoctorDirectory } from './pages/public/DoctorDirectory';
import { DoctorProfile } from './pages/public/DoctorProfile';
import { Login } from './pages/public/Login';
import { Register } from './pages/public/Register';
import { NotFound } from './pages/public/NotFound';
import { PatientDashboard } from './pages/patient/PatientDashboard';
import { FindDoctors } from './pages/patient/FindDoctors';
import { BookAppointment } from './pages/patient/BookAppointment';
import { MyAppointments } from './pages/patient/MyAppointments';
import { AppointmentHistory } from './pages/patient/AppointmentHistory';
import { Notifications } from './pages/patient/Notifications';
import { PatientProfile } from './pages/patient/PatientProfile';
import { DoctorDashboard } from './pages/doctor/DoctorDashboard';
import { DoctorAppointments } from './pages/doctor/DoctorAppointments';
import { AvailabilityManager } from './pages/doctor/AvailabilityManager';
import { DoctorProfileManager } from './pages/doctor/DoctorProfileManager';
import { DoctorNotifications } from './pages/doctor/DoctorNotifications';
import { MyPatients } from './pages/doctor/MyPatients';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { ManageDoctors } from './pages/admin/ManageDoctors';
import { ManagePatients } from './pages/admin/ManagePatients';
import { ManageSpecialties } from './pages/admin/ManageSpecialties';
import { ManageAppointments } from './pages/admin/ManageAppointments';
import { ProtectedRoute } from './components/ProtectedRoute';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/about" element={<About />} />
      <Route path="/doctors" element={<DoctorDirectory />} />
      <Route path="/doctors/:id" element={<DoctorProfile />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/patient" element={<ProtectedRoute roles={['PATIENT']}><Navigate to="/patient/dashboard" replace /></ProtectedRoute>} />
      <Route path="/patient/dashboard" element={<ProtectedRoute roles={['PATIENT']}><PatientDashboard /></ProtectedRoute>} />
      <Route path="/patient/find-doctors" element={<ProtectedRoute roles={['PATIENT']}><FindDoctors /></ProtectedRoute>} />
      <Route path="/patient/book/:doctorId" element={<ProtectedRoute roles={['PATIENT']}><BookAppointment /></ProtectedRoute>} />
      <Route path="/patient/appointments" element={<ProtectedRoute roles={['PATIENT']}><MyAppointments /></ProtectedRoute>} />
      <Route path="/patient/history" element={<ProtectedRoute roles={['PATIENT']}><AppointmentHistory /></ProtectedRoute>} />
      <Route path="/patient/notifications" element={<ProtectedRoute roles={['PATIENT']}><Notifications /></ProtectedRoute>} />
      <Route path="/patient/profile" element={<ProtectedRoute roles={['PATIENT']}><PatientProfile /></ProtectedRoute>} />

      <Route path="/doctor" element={<ProtectedRoute roles={['DOCTOR']}><Navigate to="/doctor/dashboard" replace /></ProtectedRoute>} />
      <Route path="/doctor/dashboard" element={<ProtectedRoute roles={['DOCTOR']}><DoctorDashboard /></ProtectedRoute>} />
      <Route path="/doctor/appointments" element={<ProtectedRoute roles={['DOCTOR']}><DoctorAppointments /></ProtectedRoute>} />
      <Route path="/doctor/patients" element={<ProtectedRoute roles={['DOCTOR']}><MyPatients /></ProtectedRoute>} />
      <Route path="/doctor/availability" element={<ProtectedRoute roles={['DOCTOR']}><AvailabilityManager /></ProtectedRoute>} />
      <Route path="/doctor/profile" element={<ProtectedRoute roles={['DOCTOR']}><DoctorProfileManager /></ProtectedRoute>} />
      <Route path="/doctor/notifications" element={<ProtectedRoute roles={['DOCTOR']}><DoctorNotifications /></ProtectedRoute>} />

      <Route path="/admin" element={<ProtectedRoute roles={['ADMIN']}><AdminDashboard /></ProtectedRoute>} />
      <Route path="/admin/doctors" element={<ProtectedRoute roles={['ADMIN']}><ManageDoctors /></ProtectedRoute>} />
      <Route path="/admin/patients" element={<ProtectedRoute roles={['ADMIN']}><ManagePatients /></ProtectedRoute>} />
      <Route path="/admin/specialties" element={<ProtectedRoute roles={['ADMIN']}><ManageSpecialties /></ProtectedRoute>} />
      <Route path="/admin/appointments" element={<ProtectedRoute roles={['ADMIN']}><ManageAppointments /></ProtectedRoute>} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}