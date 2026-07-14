import { PrismaClient } from "@prisma/client";
import { env } from "./env.js";

const globalForPrisma = globalThis;

const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: env.isProduction ? ["error"] : ["query", "warn", "error"]
  });

if (!env.isProduction) {
  globalForPrisma.prisma = prisma;
}

export default prisma;
