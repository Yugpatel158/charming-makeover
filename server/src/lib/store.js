/**
 * Tiny JSON-file collection store.
 * Good for a small business site. Swap for MongoDB/Postgres later without
 * touching the routes, because they only use this interface.
 */
import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { config } from "../config.js";

class Collection {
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
    const items = await this.load();
    return [...items].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  async find(id) {
    return (await this.load()).find((i) => i.id === id) || null;
  }

  async insert(data) {
    const items = await this.load();
    const item = { id: crypto.randomUUID(), ...data, createdAt: new Date().toISOString() };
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

export const bookings = new Collection("bookings");
export const messages = new Collection("messages");
export const reviews = new Collection("reviews");
