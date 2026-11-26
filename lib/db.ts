import { Pool } from "pg";

// В Next.js серверные модули могут переиспользоваться между запросами.
// Глобальный пул не позволяет создавать новый пул соединений на каждый запрос.
const globalForPg = globalThis as typeof globalThis & { pgPool?: Pool };

export function getPool(): Pool {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error("Не задана переменная окружения DATABASE_URL.");
  }

  if (!globalForPg.pgPool) {
    const useSsl = process.env.PGSSL?.toLowerCase() === "true";
    globalForPg.pgPool = new Pool({
      connectionString,
      max: 5,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 10_000,
      ...(useSsl ? { ssl: { rejectUnauthorized: false } } : {}),
    });
  }

  return globalForPg.pgPool;
}
