import { loadEnvFile } from "node:process";

loadEnvFile(".env");
const { drizzle } = await import("drizzle-orm/mysql2");
const { migrate } = await import("drizzle-orm/mysql2/migrator");
const mysql = await import("mysql2/promise");
const connection = await mysql.createConnection({ uri: process.env.DATABASE_URL, timezone: "Z" });
await migrate(drizzle({ client: connection }), { migrationsFolder: "./drizzle" });
await connection.end();
console.log("Portal migrations completed.");
