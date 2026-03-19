// prisma.config.ts
import 'dotenv/config'; // Explicitly loads environment variables
import { defineConfig, env } from 'prisma/config';

export default defineConfig({
  schema: 'prisma/schema.prisma', // location of your schema file
  migrations: {
    path: 'prisma/migrations',
  },
  datasource: {
    url: env('DATABASE_URL'), // DATABASE_URL is now read from here
  },
});
