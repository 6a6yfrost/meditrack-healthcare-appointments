# MediTrack Deployment Documentation

## 1. Overview

MediTrack is deployed using three cloud services:

- Vercel – frontend hosting.
- Render – backend hosting.
- Neon – PostgreSQL database hosting.

This architecture separates the frontend, backend and database services.

## 2. Frontend Deployment – Vercel

The React frontend is hosted on Vercel.

**Production URL:**  
https://meditrack-frontend-seven.vercel.app/

Deployment configuration:

- Framework: Vite
- Root Directory: `client`
- Build Command: `npm run build`
- Output Directory: `dist`
- Environment Variable: `VITE_API_URL`

The frontend communicates with the backend through the configured API URL.

## 3. Backend Deployment – Render

The NestJS backend is hosted on Render.

**Backend URL:**  
https://meditrack-api-ljak.onrender.com

Configuration:

- Root Directory: `api`
- Build Command: `npm install --include=dev && npx prisma generate && npm run build`
- Start Command: `npm run start:prod`

Required environment variables:

- `DATABASE_URL`
- `DIRECT_URL`
- `JWT_SECRET`
- `NODE_ENV`

Secret values are configured privately in the Render dashboard and are not included in the repository.

## 4. Database Deployment – Neon

MediTrack uses Neon PostgreSQL as its production database.

The database connection is configured through environment variables.

Prisma is used to manage the database schema and migrations.

The production migration was successfully applied using:

```bash
npx prisma migrate deploy
```

## 5. Deployment Verification

The following deployment checks were completed:

- Frontend production build completed successfully.
- Vercel deployment status showed Ready.
- Render backend started successfully.
- Neon database connection was established.
- User registration was tested successfully.

Additional verification of doctor records and appointment functionality remains in progress.

## 6. Security Considerations

- Database credentials are stored as environment variables.
- JWT secrets are not committed to GitHub.
- Production configuration is managed through hosting dashboards.
- Only fictional test data should be used during development and demonstration.

## 7. Deployment Conclusion

MediTrack has been successfully deployed using Vercel, Render and Neon PostgreSQL. The services provide a cloud-hosted environment for the application's frontend, backend and database.
