import { Pool } from 'pg';

const globalForPostgres = globalThis;

export function getPool() {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is not configured.');
  }

  if (!globalForPostgres.wbgymPostgresPool) {
    globalForPostgres.wbgymPostgresPool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 10,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 5_000,
    });
  }

  return globalForPostgres.wbgymPostgresPool;
}

export function query(text, values = []) {
  return getPool().query(text, values);
}
