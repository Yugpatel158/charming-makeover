import "dotenv/config";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const env = process.env;
const onVercel = Boolean(env.VERCEL);

export const config = {
  port: Number(env.PORT) || 5000,
  adminToken: env.ADMIN_TOKEN || "",
  clientOrigin: env.CLIENT_ORIGIN || "http://localhost:5173",
  whatsappNumber: (env.WHATSAPP_NUMBER || "916355836461").replace(/\D/g, ""),
  isProd: env.NODE_ENV === "production" || onVercel,
  onVercel,
  // Vercel's file system is read-only apart from a temporary folder.
  storageDir: onVercel ? path.join(os.tmpdir(), "charming-storage") : path.resolve(here, "../storage"),
  clientDist: path.resolve(here, "../../client/dist"),

  // Upstash Redis (free tier; add it from the Vercel Marketplace). Keeps
  // bookings, messages and reviews safe on Vercel. Without it, files are used.
  redis: {
    url: env.UPSTASH_REDIS_REST_URL || env.KV_REST_API_URL || "",
    token: env.UPSTASH_REDIS_REST_TOKEN || env.KV_REST_API_TOKEN || "",
  },

  // Email notifications for the contact and booking forms (Gmail by default).
  smtp: {
    host: env.SMTP_HOST || "smtp.gmail.com",
    port: Number(env.SMTP_PORT) || 465,
    user: (env.SMTP_USER || "").trim(),
    pass: (env.SMTP_PASS || "").replace(/\s+/g, ""), // Gmail shows app passwords in groups of 4
  },
  mailTo: env.MAIL_TO || "charmingmakeover01@gmail.com",
};
