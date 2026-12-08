import { PrismaClient, Role } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('Password123!', 12);

  const specialtySeed = [
    { name: 'General Medicine', description: 'Primary and general healthcare' },
    { name: 'General Practice', description: 'Everyday primary care, prevention, and common health concerns' },
    { name: 'Cardiology', description: 'Heart and cardiovascular care' },
    { name: 'Dermatology', description: 'Skin, hair, and nail care' },
    { name: 'Dentistry', description: 'Dental and oral healthcare' },
    { name: 'Neurology', description: 'Brain, spine, and nervous system care' },
    { name: 'Orthopedics', description: 'Bones, joints, and musculoskeletal care' },
    { name: 'Pediatrics', description: 'Medical care for infants and children' },
    { name: 'Psychiatry', description: 'Mental health and behavioral care' },
    { name: 'Gynecology', description: 'Female reproductive and obstetric care' },
    { name: 'Ophthalmology', description: 'Eye and vision care' },
  ];

  const specialties: Record<string, string> = {};
  for (const specialty of specialtySeed) {
    const saved = await prisma.specialty.upsert({
      where: { name: specialty.name },
      update: { description: specialty.description },
      create: specialty,
    });
    specialties[specialty.name] = saved.id;
  }

  await prisma.user.upsert({
    where: { email: 'admin@meditrack.local' },
    update: {},
    create: {
      fullName: 'System Administrator',
      email: 'admin@meditrack.local',
      passwordHash,
      role: Role.ADMIN,
    },
  });

  const doctorSeed = [
    { name: 'Dr. Olivia Harper', email: 'olivia.harper@meditrack.local', specialty: 'General Practice', qualifications: 'MD, Family Medicine', experience: 10, fee: 52, biography: 'Provides preventive care, routine checkups, and support for common health concerns.', days: [1, 2, 4, 5] },
    { name: 'Dr. Ethan Brooks', email: 'ethan.brooks@meditrack.local', specialty: 'General Practice', qualifications: 'MBBS, General Practice', experience: 7, fee: 45, biography: 'Helps patients manage everyday health needs with a focus on continuity of care.', days: [1, 3, 4] },
    { name: 'Dr. Sarah Mitchell', email: 'doctor@meditrack.local', specialty: 'General Medicine', qualifications: 'MD, Family Medicine', experience: 8, fee: 50, biography: 'Provides comprehensive primary and preventive care.', days: [1, 2, 3, 4, 5] },
    { name: 'Dr. Benjamin Foster', email: 'benjamin.foster@meditrack.local', specialty: 'General Medicine', qualifications: 'MD, Internal Medicine', experience: 11, fee: 55, biography: 'Focuses on adult wellness, chronic conditions, and preventive medicine.', days: [1, 2, 4] },
    { name: 'Dr. Lauren Hughes', email: 'lauren.hughes@meditrack.local', specialty: 'General Medicine', qualifications: 'MBBS, General Practice', experience: 9, fee: 48, biography: 'Offers family-centered care and long-term health planning.', days: [2, 3, 5] },
    { name: 'Dr. Marcus Green', email: 'marcus.green@meditrack.local', specialty: 'General Medicine', qualifications: 'MD, Primary Care', experience: 14, fee: 60, biography: 'Specializes in primary care diagnosis and lifestyle medicine.', days: [1, 3, 4, 5] },

    { name: 'Dr. Daniel Rivera', email: 'daniel.rivera@meditrack.local', specialty: 'Cardiology', qualifications: 'MD, Cardiology', experience: 12, fee: 85, biography: 'Specializes in cardiovascular health and heart disease prevention.', days: [1, 3, 5] },
    { name: 'Dr. Rachel Kim', email: 'rachel.kim@meditrack.local', specialty: 'Cardiology', qualifications: 'MD, Interventional Cardiology', experience: 16, fee: 110, biography: 'Provides advanced diagnostic and interventional heart care.', days: [2, 4] },
    { name: 'Dr. Victor Allen', email: 'victor.allen@meditrack.local', specialty: 'Cardiology', qualifications: 'MD, Cardiac Electrophysiology', experience: 13, fee: 105, biography: 'Treats irregular heart rhythms and cardiac conduction disorders.', days: [1, 3, 4] },
    { name: 'Dr. Sophia Laurent', email: 'sophia.laurent@meditrack.local', specialty: 'Cardiology', qualifications: 'MD, Preventive Cardiology', experience: 10, fee: 90, biography: 'Supports heart health through prevention and risk management.', days: [2, 3, 5] },

    { name: 'Dr. Emily Chen', email: 'emily.chen@meditrack.local', specialty: 'Dermatology', qualifications: 'MD, Dermatology', experience: 9, fee: 70, biography: 'Treats acne, eczema, skin allergies, and general skin conditions.', days: [2, 3, 4] },
    { name: 'Dr. Hannah Lewis', email: 'hannah.lewis@meditrack.local', specialty: 'Dermatology', qualifications: 'MD, Cosmetic Dermatology', experience: 12, fee: 95, biography: 'Provides medical and cosmetic skin care for a wide range of concerns.', days: [1, 4, 5] },
    { name: 'Dr. Omar Hassan', email: 'omar.hassan@meditrack.local', specialty: 'Dermatology', qualifications: 'MD, Dermatopathology', experience: 15, fee: 100, biography: 'Specializes in diagnosing complex skin diseases and abnormal lesions.', days: [1, 2, 5] },
    { name: 'Dr. Grace Turner', email: 'grace.turner@meditrack.local', specialty: 'Dermatology', qualifications: 'MD, Pediatric Dermatology', experience: 8, fee: 78, biography: 'Cares for eczema, rashes, and skin conditions in children and teens.', days: [2, 3, 4] },

    { name: 'Dr. Michael Thompson', email: 'michael.thompson@meditrack.local', specialty: 'Dentistry', qualifications: 'DDS', experience: 11, fee: 65, biography: 'Provides dental exams, restorative care, and oral health treatment.', days: [1, 2, 4, 5] },
    { name: 'Dr. Chloe Bennett', email: 'chloe.bennett@meditrack.local', specialty: 'Dentistry', qualifications: 'DDS, Orthodontics', experience: 13, fee: 80, biography: 'Focuses on orthodontic treatment and bite alignment.', days: [1, 3, 5] },
    { name: 'Dr. Samuel Wright', email: 'samuel.wright@meditrack.local', specialty: 'Dentistry', qualifications: 'DMD, Oral Surgery', experience: 17, fee: 120, biography: 'Provides oral surgery, extractions, and implant consultations.', days: [2, 4] },
    { name: 'Dr. Isabella Moore', email: 'isabella.moore@meditrack.local', specialty: 'Dentistry', qualifications: 'DDS, Pediatric Dentistry', experience: 10, fee: 72, biography: 'Offers preventive and restorative dental care for children.', days: [1, 2, 3, 5] },

    { name: 'Dr. Priya Sharma', email: 'priya.sharma@meditrack.local', specialty: 'Neurology', qualifications: 'MD, Neurology', experience: 14, fee: 95, biography: 'Focuses on headaches, seizures, neuropathy, and nervous system disorders.', days: [1, 2, 3] },
    { name: 'Dr. Liam Carter', email: 'liam.carter@meditrack.local', specialty: 'Neurology', qualifications: 'MD, Neurophysiology', experience: 12, fee: 92, biography: 'Diagnoses nerve and muscle disorders using advanced testing.', days: [2, 4, 5] },
    { name: 'Dr. Maya Robinson', email: 'maya.robinson@meditrack.local', specialty: 'Neurology', qualifications: 'MD, Stroke Neurology', experience: 16, fee: 115, biography: 'Specializes in stroke prevention, diagnosis, and recovery.', days: [1, 3, 5] },
    { name: 'Dr. Alexander King', email: 'alexander.king@meditrack.local', specialty: 'Neurology', qualifications: 'MD, Movement Disorders', experience: 11, fee: 98, biography: 'Treats Parkinson’s disease and other movement disorders.', days: [1, 2, 4] },

    { name: 'Dr. James Wilson', email: 'james.wilson@meditrack.local', specialty: 'Orthopedics', qualifications: 'MD, Orthopedic Surgery', experience: 16, fee: 90, biography: 'Treats joint injuries, sports injuries, and musculoskeletal conditions.', days: [2, 4, 5] },
    { name: 'Dr. Natalie Adams', email: 'natalie.adams@meditrack.local', specialty: 'Orthopedics', qualifications: 'MD, Sports Medicine', experience: 10, fee: 82, biography: 'Helps athletes recover from injuries and improve mobility.', days: [1, 3, 4] },
    { name: 'Dr. Ryan Cooper', email: 'ryan.cooper@meditrack.local', specialty: 'Orthopedics', qualifications: 'MD, Joint Replacement', experience: 18, fee: 125, biography: 'Provides hip and knee joint replacement and rehabilitation care.', days: [1, 2, 5] },
    { name: 'Dr. Elena Garcia', email: 'elena.garcia@meditrack.local', specialty: 'Orthopedics', qualifications: 'MD, Spine Surgery', experience: 15, fee: 118, biography: 'Cares for back pain, spinal injuries, and degenerative spine conditions.', days: [2, 3, 4] },

    { name: 'Dr. Olivia Martinez', email: 'olivia.martinez@meditrack.local', specialty: 'Pediatrics', qualifications: 'MD, Pediatrics', experience: 7, fee: 55, biography: 'Offers preventive, acute, and routine care for children and adolescents.', days: [1, 3, 4, 5] },
    { name: 'Dr. Ethan Clark', email: 'ethan.clark@meditrack.local', specialty: 'Pediatrics', qualifications: 'MD, Pediatric Infectious Disease', experience: 12, fee: 88, biography: 'Treats childhood infections and supports immunization care.', days: [1, 2, 4] },
    { name: 'Dr. Mia Johnson', email: 'mia.johnson@meditrack.local', specialty: 'Pediatrics', qualifications: 'MD, Pediatric Endocrinology', experience: 14, fee: 92, biography: 'Cares for childhood growth, puberty, and endocrine conditions.', days: [2, 3, 5] },
    { name: 'Dr. Lucas Evans', email: 'lucas.evans@meditrack.local', specialty: 'Pediatrics', qualifications: 'MD, Adolescent Medicine', experience: 9, fee: 65, biography: 'Provides physical, emotional, and mental health support for teens.', days: [1, 3, 4] },

    { name: 'Dr. Noah Williams', email: 'noah.williams@meditrack.local', specialty: 'Psychiatry', qualifications: 'MD, Psychiatry', experience: 10, fee: 80, biography: 'Provides compassionate support for anxiety, depression, and mood disorders.', days: [1, 2, 4] },
    { name: 'Dr. Zoe Nelson', email: 'zoe.nelson@meditrack.local', specialty: 'Psychiatry', qualifications: 'MD, Child and Adolescent Psychiatry', experience: 13, fee: 95, biography: 'Supports young patients with anxiety, ADHD, trauma, and mood concerns.', days: [2, 3, 5] },
    { name: 'Dr. Henry Scott', email: 'henry.scott@meditrack.local', specialty: 'Psychiatry', qualifications: 'MD, Addiction Psychiatry', experience: 15, fee: 105, biography: 'Provides treatment for substance use and behavioral addictions.', days: [1, 3, 4] },
    { name: 'Dr. Layla Morgan', email: 'layla.morgan@meditrack.local', specialty: 'Psychiatry', qualifications: 'MD, General Psychiatry', experience: 11, fee: 88, biography: 'Offers therapy-focused assessment and medication management.', days: [1, 2, 5] },

    { name: 'Dr. Ava Patel', email: 'ava.patel@meditrack.local', specialty: 'Gynecology', qualifications: 'MD, Obstetrics and Gynecology', experience: 13, fee: 75, biography: 'Supports reproductive health, preventive care, and gynecological treatment.', days: [2, 3, 5] },
    { name: 'Dr. Charlotte Reed', email: 'charlotte.reed@meditrack.local', specialty: 'Gynecology', qualifications: 'MD, Reproductive Endocrinology', experience: 16, fee: 112, biography: 'Specializes in fertility, hormonal balance, and reproductive health.', days: [1, 3, 4] },
    { name: 'Dr. Julian Baker', email: 'julian.baker@meditrack.local', specialty: 'Gynecology', qualifications: 'MD, Maternal-Fetal Medicine', experience: 17, fee: 120, biography: 'Provides care for high-risk pregnancy and maternal wellness.', days: [1, 2, 5] },
    { name: 'Dr. Harper Diaz', email: 'harper.diaz@meditrack.local', specialty: 'Gynecology', qualifications: 'MD, Gynecologic Oncology', experience: 14, fee: 115, biography: 'Diagnoses and treats cancers and complex conditions of the female reproductive system.', days: [2, 4, 5] },

    { name: 'Dr. Ethan Brown', email: 'ethan.brown@meditrack.local', specialty: 'Ophthalmology', qualifications: 'MD, Ophthalmology', experience: 15, fee: 88, biography: 'Diagnoses and treats eye conditions and provides vision care.', days: [1, 3, 4, 5] },
    { name: 'Dr. Amelia Ward', email: 'amelia.ward@meditrack.local', specialty: 'Ophthalmology', qualifications: 'MD, Retina Specialist', experience: 14, fee: 105, biography: 'Treats retinal conditions, macular degeneration, and diabetic eye disease.', days: [1, 2, 4] },
    { name: 'Dr. Leo Phillips', email: 'leo.phillips@meditrack.local', specialty: 'Ophthalmology', qualifications: 'MD, Cornea and External Disease', experience: 11, fee: 98, biography: 'Provides care for corneal disease, injuries, and refractive conditions.', days: [2, 3, 5] },
    { name: 'Dr. Nora Campbell', email: 'nora.campbell@meditrack.local', specialty: 'Ophthalmology', qualifications: 'MD, Pediatric Ophthalmology', experience: 13, fee: 102, biography: 'Specializes in children’s eye health, vision development, and strabismus.', days: [1, 3, 5] },
  ];

  for (const doctorData of doctorSeed) {
    const doctorUser = await prisma.user.upsert({
      where: { email: doctorData.email },
      update: {
        fullName: doctorData.name,
        role: Role.DOCTOR,
      },
      create: {
        fullName: doctorData.name,
        email: doctorData.email,
        passwordHash,
        role: Role.DOCTOR,
      },
    });

    const doctor = await prisma.doctor.upsert({
      where: { userId: doctorUser.id },
      update: {
        specialtyId: specialties[doctorData.specialty],
        qualifications: doctorData.qualifications,
        experience: doctorData.experience,
        consultationFee: doctorData.fee,
        biography: doctorData.biography,
        isActive: true,
      },
      create: {
        userId: doctorUser.id,
        specialtyId: specialties[doctorData.specialty],
        qualifications: doctorData.qualifications,
        experience: doctorData.experience,
        consultationFee: doctorData.fee,
        biography: doctorData.biography,
        isActive: true,
      },
    });

    await prisma.availability.deleteMany({ where: { doctorId: doctor.id } });
    await prisma.availability.createMany({
      data: doctorData.days.map((dayOfWeek) => ({
        doctorId: doctor.id,
        dayOfWeek,
        startTime: '09:00',
        endTime: '17:00',
        appointmentDuration: 30,
      })),
    });
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });