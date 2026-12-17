import "dotenv/config";

import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

if (process.env.NODE_ENV === "development" && process.env.DATABASE_URL) {
  const { host, pathname } = new URL(process.env.DATABASE_URL);
  console.log(`DATABASE: ${host}${pathname}`);
}

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

export const prisma = new PrismaClient({
  adapter,
});

export async function disconnectDatabase(): Promise<void> {
  await prisma.$disconnect();
}
