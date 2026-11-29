import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import * as schema from "./schema";

const globalDb = globalThis as unknown as { portalPool?: mysql.Pool };
export const pool =
  globalDb.portalPool ??
  mysql.createPool({ uri: process.env.DATABASE_URL, connectionLimit: 8, timezone: "Z" });
if (process.env.NODE_ENV !== "production") globalDb.portalPool = pool;
export const db = drizzle({ client: pool, schema, mode: "default" });
