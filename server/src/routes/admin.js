import { Router } from "express";
import { requireAdmin } from "../middleware/auth.js";
import { bookings, messages, reviews } from "../lib/store.js";

const router = Router();
router.use(requireAdmin);
router.use((req, res, next) => {
  res.set("Cache-Control", "no-store");
  next();
});

const BOOKING_STATUSES = ["new", "confirmed", "completed", "cancelled"];

router.get("/verify", (req, res) => res.json({ ok: true }));

router.get("/summary", async (req, res) => {
  const [b, m, r] = await Promise.all([bookings.all(), messages.all(), reviews.all()]);
  res.json({
    bookings: { total: b.length, new: b.filter((x) => x.status === "new").length },
    messages: { total: m.length, unread: m.filter((x) => !x.read).length },
    reviews: { total: r.length, pending: r.filter((x) => !x.approved).length },
  });
});

/* bookings */
router.get("/bookings", async (req, res) => res.json(await bookings.all()));

router.patch("/bookings/:id", async (req, res) => {
  const { status, note } = req.body || {};
  const patch = {};
  if (status !== undefined) {
    if (!BOOKING_STATUSES.includes(status)) return res.status(422).json({ error: "Invalid status" });
    patch.status = status;
  }
  if (note !== undefined) patch.note = String(note).slice(0, 1000);
  const item = await bookings.update(req.params.id, patch);
  if (!item) return res.status(404).json({ error: "Booking not found" });
  res.json(item);
});

router.delete("/bookings/:id", async (req, res) => {
  if (!(await bookings.remove(req.params.id))) return res.status(404).json({ error: "Booking not found" });
  res.status(204).end();
});

/* messages */
router.get("/messages", async (req, res) => res.json(await messages.all()));

router.patch("/messages/:id", async (req, res) => {
  const item = await messages.update(req.params.id, { read: Boolean(req.body?.read) });
  if (!item) return res.status(404).json({ error: "Message not found" });
  res.json(item);
});

router.delete("/messages/:id", async (req, res) => {
  if (!(await messages.remove(req.params.id))) return res.status(404).json({ error: "Message not found" });
  res.status(204).end();
});

/* reviews */
router.get("/reviews", async (req, res) => res.json(await reviews.all()));

router.patch("/reviews/:id", async (req, res) => {
  const item = await reviews.update(req.params.id, { approved: Boolean(req.body?.approved) });
  if (!item) return res.status(404).json({ error: "Review not found" });
  res.json(item);
});

router.delete("/reviews/:id", async (req, res) => {
  if (!(await reviews.remove(req.params.id))) return res.status(404).json({ error: "Review not found" });
  res.status(204).end();
});

export default router;
