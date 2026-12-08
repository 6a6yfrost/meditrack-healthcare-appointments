# Local database setup

The API uses PostgreSQL. Login, registration, and the rest of the API require a reachable database with the Prisma migrations applied.

1. Start PostgreSQL and create a database named `meditrack`.
2. Copy `api/.env.example` to `api/.env`.
3. Set `DATABASE_URL` in `api/.env` to the username, password, host, port, and database name configured on your machine. Keep this file local and do not commit real credentials.
4. From the `api` directory, run:

   ```sh
   npm install
   npm run prisma:generate
   npx prisma migrate deploy
   npm run prisma:seed
   npm run start:dev
   ```

The seed creates demo accounts with password `Password123!`, including `doctor@meditrack.local`. Use those accounts only for local development.

If the frontend reports that it cannot reach the API, check the API terminal for PostgreSQL connection errors and confirm that `client/.env` points to the API URL.