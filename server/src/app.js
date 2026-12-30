import express from "express";
import cors from "cors";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import fs from "node:fs";
import path from "node:path";
import { config } from "./config.js";
import contentRoutes from "./routes/content.js";
import formRoutes from "./routes/forms.js";
import adminRoutes from "./routes/admin.js";
import { errorHandler, notFound } from "./middleware/errors.js";
import { storage } from "./lib/store.js";
import { mailEnabled } from "./lib/mailer.js";

export function createApp() {
  const app = express();

  app.disable("x-powered-by");
  app.set("trust proxy", 1);

  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
          fontSrc: ["'self'", "https://fonts.gstatic.com"],
          imgSrc: ["'self'", "data:", "https://*.cdninstagram.com", "https://*.fbcdn.net"],
          // Instagram's official embed script and iframes
          scriptSrc: ["'self'", "https://www.instagram.com"],
          frameSrc: ["https://www.instagram.com"],
          connectSrc: ["'self'", "https://www.instagram.com", "https://formsubmit.co"],
        },
      },
    })
  );
  app.use(cors({ origin: config.isProd ? false : config.clientOrigin }));
  app.use(express.json({ limit: "20kb" }));

  // Limit form spam: 10 submissions per 15 minutes per IP.
  const formLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    message: { error: "Too many submissions. Please try again later or call us." },
  });
  // Slow down admin token guessing: only failed requests count.
  const adminLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20,
    skipSuccessfulRequests: true,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    message: { error: "Too many requests. Please wait a few minutes." },
  });

  // Health check. Also shows whether storage and email are set up (no secrets).
  app.get("/api/health", (req, res) =>
    res.json({ ok: true, time: new Date().toISOString(), storage: storage.kind, email: mailEnabled() })
  );
  app.use("/api", contentRoutes);
  app.post(["/api/bookings", "/api/contact", "/api/reviews"], formLimiter);
  app.use("/api", formRoutes);
  app.use("/api/admin", adminLimiter, adminRoutes);
  app.use("/api", notFound);

  // In production, serve the built React app and let React Router handle routes.
  const indexHtml = path.join(config.clientDist, "index.html");
  if (fs.existsSync(indexHtml)) {
    app.use(express.static(config.clientDist, { maxAge: "7d", index: false }));
    app.use((req, res, next) => {
      if (req.method !== "GET") return next();
      res.set("Cache-Control", "no-cache");
      res.sendFile(indexHtml);
    });
  }

  app.use(errorHandler);
  return app;
}
