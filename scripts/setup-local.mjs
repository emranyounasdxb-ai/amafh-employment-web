import { randomBytes } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";

if (existsSync(".env")) {
  console.log("Existing .env preserved.");
  process.exit(0);
}

const password = randomBytes(24).toString("hex");
const source = readFileSync(".env.example", "utf8")
  .replaceAll("replace-local-password", password)
  .replace("replace-local-root-password", randomBytes(32).toString("hex"))
  .replace("replace-with-at-least-32-random-characters", randomBytes(48).toString("base64url"))
  .replace("replace-with-a-strong-unique-password", randomBytes(24).toString("base64url"));

writeFileSync(".env", source, { mode: 0o600, flag: "wx" });
console.log("Created local configuration with unique secrets. No production settings changed.");
