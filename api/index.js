/**
 * Vercel serverless entry: every /api/* request is handled by the Express app.
 * The React site itself is served by Vercel as static files from client/dist.
 */
import { createApp } from "../server/src/app.js";

export default createApp();
