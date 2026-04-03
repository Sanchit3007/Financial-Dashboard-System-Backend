// src/db.ts
import 'dotenv/config'; // Force env vars to load before the client initializes
import { PrismaClient } from '@prisma/client';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';

// 1. Initialize the SQLite adapter using your database URL
const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL as string,
});

// 2. Pass the adapter into the Prisma Client
export const prisma = new PrismaClient({ adapter });