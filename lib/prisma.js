import { PrismaClient } from "@prisma/client"; // path from generator
import { PrismaPg } from "@prisma/adapter-pg";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is missing in your .env file!");
}

// Create adapter
const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL
});

// Create Prisma client with adapter
export const db = globalThis.prisma || new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") {
  globalThis.prisma = db;
}

// globalThis.prisma: This global variable ensures that the Prisma client instance is
// reused across hot reloads during development. Without this, each time your application
// reloads, a new instance of the Prisma client would be created, potentially leading
// to connection issues.