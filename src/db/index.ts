import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

const globalForDb = globalThis as typeof globalThis & {
  __arenaNextJsPostgresqlPool?: Pool;
};

function getPool(): Pool {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error("DATABASE_URL is required");
  }
  if (!globalForDb.__arenaNextJsPostgresqlPool) {
    globalForDb.__arenaNextJsPostgresqlPool = new Pool({
      connectionString: databaseUrl,
    });
  }
  return globalForDb.__arenaNextJsPostgresqlPool;
}

// Proxys "paresseux" : ne se connectent (et ne plantent) qu'au moment
// d'une vraie requête, jamais au simple import du module. Ça permet au
// site de builder/déployer même sans DATABASE_URL configurée — seules
// les pages qui interrogent réellement la base échoueront à l'exécution.
export const pool: Pool = new Proxy({} as Pool, {
  get(_target, prop) {
    const real = getPool() as unknown as Record<string | symbol, unknown>;
    const value = real[prop as string];
    return typeof value === "function" ? value.bind(real) : value;
  },
}) as Pool;

type DbInstance = ReturnType<typeof drizzle>;

export const db: DbInstance = new Proxy({} as DbInstance, {
  get(_target, prop) {
    const instance = drizzle(getPool()) as unknown as Record<string | symbol, unknown>;
    const value = instance[prop as string];
    return typeof value === "function" ? value.bind(instance) : value;
  },
}) as DbInstance;