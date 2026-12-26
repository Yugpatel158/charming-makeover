import "dotenv/config";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));

export const config = {
  port: Number(process.env.PORT) || 5000,
  adminToken: process.env.ADMIN_TOKEN || "",
  clientOrigin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
  whatsappNumber: (process.env.WHATSAPP_NUMBER || "916355836461").replace(/\D/g, ""),
  isProd: process.env.NODE_ENV === "production",
  storageDir: path.resolve(here, "../storage"),
  clientDist: path.resolve(here, "../../client/dist"),
};
