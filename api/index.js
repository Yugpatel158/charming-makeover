/**
 * Vercel serverless entry: every /api/* request is handled by the Express app.
 * The React site itself is served by Vercel as static files from client/dist.
 */
import app from "../server/src/index.js";

export default app;
