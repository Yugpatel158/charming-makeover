import { createApp } from "./app.js";
import { config } from "./config.js";

const app = createApp();

app.listen(config.port, () => {
  console.log(`✨ Charming Makeover API running on http://localhost:${config.port}`);
  if (!config.adminToken || config.adminToken.startsWith("change-this")) {
    console.warn("⚠  ADMIN_TOKEN is not set. The /admin dashboard is disabled until you set it in server/.env");
  }
});
