import { Router } from "express";
import {
  site,
  services,
  bridalPackages,
  addOns,
  portfolio,
  portfolioCategories,
  faqs,
  instagramPosts,
} from "../data/content.js";

const router = Router();

// Content changes rarely: let browsers cache it briefly.
router.use((req, res, next) => {
  res.set("Cache-Control", "public, max-age=300");
  next();
});

router.get("/site", (req, res) => res.json(site));

router.get("/services", (req, res) => {
  const list = req.query.featured === "true" ? services.filter((s) => s.featured) : services;
  res.json(list);
});

router.get("/services/:id", (req, res) => {
  const service = services.find((s) => s.id === req.params.id);
  if (!service) return res.status(404).json({ error: "Service not found" });
  res.json(service);
});

router.get("/packages", (req, res) => res.json({ packages: bridalPackages, addOns }));

router.get("/portfolio", (req, res) => {
  const { category, limit } = req.query;
  let items = portfolio;
  if (category && category !== "all") items = items.filter((p) => p.category === category);
  const n = Number(limit);
  if (Number.isInteger(n) && n > 0) items = items.slice(0, n);
  res.json({ categories: portfolioCategories, items });
});

router.get("/faqs", (req, res) => res.json(faqs));

// Only well-formed post/reel links are passed to the embed script.
const IG_POST = /^https:\/\/(www\.)?instagram\.com\/(p|reel|tv)\/[A-Za-z0-9_-]+\/?/;

router.get("/instagram", (req, res) => {
  const posts = instagramPosts
    .map((url) => String(url).trim())
    .filter((url) => IG_POST.test(url))
    .map((url) => url.match(IG_POST)[0].replace(/\/?$/, "/"));
  const n = Number(req.query.limit);
  res.json({
    profile: site.instagram,
    posts: Number.isInteger(n) && n > 0 ? posts.slice(0, n) : posts,
  });
});

export default router;
