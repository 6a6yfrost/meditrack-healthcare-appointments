# MediTrack – Healthcare Appointment Management System

MediTrack is a full-stack healthcare appointment management platform designed to simplify the process of connecting patients with healthcare providers.

The platform aims to improve access to healthcare services through digital registration, medical specialty discovery and appointment management.

## Live Application

- **Frontend:** https://meditrack-frontend-seven.vercel.app/
- **Backend:** https://meditrack-api-ljak.onrender.com
- **GitHub:** https://github.com/6a6yfrost/meditrack-healthcare-appointments

## Features

- User registration and authentication.
- Medical specialty management.
- Doctor information management.
- Healthcare appointment management.
- Backend API built with NestJS.
- PostgreSQL database integration.
- Responsive web interface.

*Note: Some doctor data visibility and appointment functionality are still undergoing verification.*

## Technology Stack

### Frontend
- React
- TypeScript
- Vite

### Backend
- NestJS
- TypeScript
- Prisma ORM

### Database
- PostgreSQL
- Neon

### Deployment
- Vercel
- Render
- Neon PostgreSQL

## Project Structure

```text
meditrack-healthcare-appointments/
├── api/
│   ├── prisma/
│   └── src/
├── client/
│   └── src/
├── docs/
└── README.md
```

## Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/6a6yfrost/meditrack-healthcare-appointments.git
```

### 2. Open the project

```bash
cd meditrack-healthcare-appointments
```

### 3. Configure the backend

Navigate into the API directory:

```bash
cd api
npm install
```

Create a `.env` file using the project's `.env.example` as a reference.

Configure the required environment variables, including:

- `DATABASE_URL`
- `DIRECT_URL`
- `JWT_SECRET`
- `PORT`

Never commit real credentials or secrets.

### 4. Generate Prisma Client and run migrations

```bash
npx prisma generate
npx prisma migrate dev
```

### 5. Start the backend

```bash
npm run start:dev
```

### 6. Configure and start the frontend

In a separate terminal:

```bash
cd client
npm install
```

Create the frontend `.env` file and configure:

```env
VITE_API_URL=http://localhost:3000/api
```

Start the frontend:

```bash
npm run dev
```

## Deployment

- Frontend hosted on Vercel.
- Backend hosted on Render.
- PostgreSQL database hosted on Neon.

## Project Goal

MediTrack supports Sustainable Development Goal 3: Good Health and Well-being, by using technology to improve healthcare appointment organization and accessibility.

## Developer

Developed as an individual full-stack capstone project.
