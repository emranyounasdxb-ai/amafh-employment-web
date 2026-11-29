import { spawn } from "node:child_process";
import { loadEnvFile } from "node:process";

loadEnvFile(".env");
const database = new URL(process.env.DATABASE_URL);
if (
  database.hostname !== "127.0.0.1" ||
  database.port !== "57332" ||
  database.pathname !== "/amafh_portal"
)
  throw new Error("Development requires the dedicated local AMAFH database.");
const preview = process.argv.includes("--preview");
const server = spawn(
  process.execPath,
  preview ? ["app.cjs"] : ["node_modules/next/dist/bin/next", "dev", "--hostname", "127.0.0.1"],
  {
    stdio: "inherit",
    env: preview
      ? { ...process.env, HOSTNAME: "127.0.0.1", PORT: "3000", NODE_ENV: "production" }
      : process.env,
  },
);
let worker;
let stopping = false;
const canSendLocal = process.env.SMTP_HOST === "127.0.0.1" && process.env.SMTP_PORT === "51025";
function runWorker() {
  if (!canSendLocal || worker || stopping) return;
  worker = spawn(process.execPath, ["node_modules/tsx/dist/cli.mjs", "scripts/worker.ts"], {
    stdio: "inherit",
    env: process.env,
  });
  worker.once("exit", () => {
    worker = undefined;
  });
  worker.once("error", () => {
    worker = undefined;
    console.error("The local email worker could not start.");
  });
}
const timer = setInterval(runWorker, 30000);
runWorker();
function stop() {
  if (stopping) return;
  stopping = true;
  clearInterval(timer);
  worker?.kill();
  server.kill("SIGINT");
}
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
server.once("error", () => {
  stop();
  process.exitCode = 1;
});
server.once("exit", (code) => {
  clearInterval(timer);
  worker?.kill();
  process.exitCode = code || 0;
});
