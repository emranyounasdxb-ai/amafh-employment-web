import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { db } from "@/db";
import * as schema from "@/db/schema";

export async function queueEmail(recipient: string, subject: string, body: string) {
  await db.insert(schema.outbox).values({ id: crypto.randomUUID(), recipient, subject, body });
}
export const auth = betterAuth({
  appName: "AMAFH Employment",
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,
  database: drizzleAdapter(db, { provider: "mysql", schema }),
  user: {
    additionalFields: {
      role: { type: "string", required: false, defaultValue: "candidate", input: false },
    },
  },
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 12,
    maxPasswordLength: 128,
    requireEmailVerification: true,
    sendResetPassword: async ({ user, url }) => {
      await queueEmail(
        user.email,
        "Reset your AMAFH password",
        `Reset your password using this link:\n${url}\n\nIf you did not request this, ignore this email.`,
      );
    },
  },
  emailVerification: {
    sendOnSignUp: true,
    autoSignInAfterVerification: true,
    sendVerificationEmail: async ({ user, url }) => {
      await queueEmail(
        user.email,
        "Verify your AMAFH email",
        `Confirm your email address to use the AMAFH portal:\n${url}`,
      );
    },
  },
  session: { expiresIn: 60 * 60 * 24 * 7, updateAge: 60 * 60 * 24 },
  rateLimit: {
    enabled: true,
    storage: "database",
    window: 60,
    max: 60,
    customRules: {
      "/sign-in/email": { window: 60, max: 8 },
      "/sign-up/email": { window: 60, max: 5 },
      "/request-password-reset": { window: 60, max: 3 },
    },
  },
  plugins: [nextCookies()],
});
