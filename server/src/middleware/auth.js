import crypto from "node:crypto";
import { config } from "../config.js";

function safeEqual(a, b) {
  const ha = crypto.createHash("sha256").update(String(a)).digest();
  const hb = crypto.createHash("sha256").update(String(b)).digest();
  return crypto.timingSafeEqual(ha, hb);
}

/** Protects admin routes with a bearer token (ADMIN_TOKEN in .env). */
export function requireAdmin(req, res, next) {
  if (!config.adminToken || config.adminToken.startsWith("change-this")) {
    return res.status(503).json({ error: "Admin is not configured. Set ADMIN_TOKEN in server/.env." });
  }
  const header = req.get("authorization") || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  if (!token || !safeEqual(token, config.adminToken)) {
    return res.status(401).json({ error: "Invalid admin token" });
  }
  next();
}
