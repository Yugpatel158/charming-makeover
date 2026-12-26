/**
 * Small collection store for bookings, messages and reviews.
 *
 *  - Upstash Redis (when UPSTASH_REDIS_REST_URL / KV_REST_API_URL is set): durable,
 *    works on Vercel and any serverless host.
 *  - JSON files otherwise: durable on a normal server or your computer. On Vercel
 *    without Redis the files live in a temporary folder and are lost on redeploy.
 *
 * Routes only use this interface, so the backend can be swapped freely.
 */
import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { config } from "../config.js";

const sortNewest = (items) => [...items].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
const newItem = (data) => ({ id: crypto.randomUUID(), ...data, createdAt: new Date().toISOString() });

/* ───────── JSON files ───────── */

class FileCollection {
  constructor(name) {
    this.file = path.join(config.storageDir, `${name}.json`);
    this.items = null;
    this.queue = Promise.resolve();
  }

  async load() {
    if (this.items) return this.items;
    try {
      this.items = JSON.parse(await fs.readFile(this.file, "utf8"));
    } catch (err) {
      if (err.code !== "ENOENT") throw err;
      this.items = [];
    }
    return this.items;
  }

  // Writes are serialised and atomic (write temp file, then rename).
  persist() {
    this.queue = this.queue.then(async () => {
      await fs.mkdir(path.dirname(this.file), { recursive: true });
      const tmp = `${this.file}.${process.pid}.tmp`;
      await fs.writeFile(tmp, JSON.stringify(this.items, null, 2));
      await fs.rename(tmp, this.file);
    });
    return this.queue;
  }

  async all() {
    return sortNewest(await this.load());
  }

  async find(id) {
    return (await this.load()).find((i) => i.id === id) || null;
  }

  async insert(data) {
    const items = await this.load();
    const item = newItem(data);
    items.push(item);
    await this.persist();
    return item;
  }

  async update(id, patch) {
    const items = await this.load();
    const item = items.find((i) => i.id === id);
    if (!item) return null;
    Object.assign(item, patch, { updatedAt: new Date().toISOString() });
    await this.persist();
    return item;
  }

  async remove(id) {
    const items = await this.load();
    const idx = items.findIndex((i) => i.id === id);
    if (idx === -1) return false;
    items.splice(idx, 1);
    await this.persist();
    return true;
  }
}

/* ───────── Upstash Redis (REST) ───────── */

async function redis(command) {
  const res = await fetch(config.redis.url, {
    method: "POST",
    headers: { Authorization: `Bearer ${config.redis.token}`, "Content-Type": "application/json" },
    body: JSON.stringify(command),
    signal: AbortSignal.timeout(8000),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok || body.error) throw new Error(`Redis ${command[0]} failed: ${body.error || res.status}`);
  return body.result;
}

// Each collection is one Redis hash: field = item id, value = JSON.
class RedisCollection {
  constructor(name) {
    this.key = `charming:${name}`;
  }

  async all() {
    const flat = (await redis(["HGETALL", this.key])) || [];
    const items = [];
    for (let i = 1; i < flat.length; i += 2) items.push(JSON.parse(flat[i]));
    return sortNewest(items);
  }

  async find(id) {
    const raw = await redis(["HGET", this.key, id]);
    return raw ? JSON.parse(raw) : null;
  }

  async insert(data) {
    const item = newItem(data);
    await redis(["HSET", this.key, item.id, JSON.stringify(item)]);
    return item;
  }

  async update(id, patch) {
    const item = await this.find(id);
    if (!item) return null;
    Object.assign(item, patch, { updatedAt: new Date().toISOString() });
    await redis(["HSET", this.key, id, JSON.stringify(item)]);
    return item;
  }

  async remove(id) {
    return (await redis(["HDEL", this.key, id])) > 0;
  }
}

const useRedis = Boolean(config.redis.url && config.redis.token);
const Collection = useRedis ? RedisCollection : FileCollection;

/** Where data is kept, and whether it survives restarts and redeploys. */
export const storage = {
  kind: useRedis ? "redis" : config.onVercel ? "temporary" : "file",
  durable: useRedis || !config.onVercel,
};

export const bookings = new Collection("bookings");
export const messages = new Collection("messages");
export const reviews = new Collection("reviews");
