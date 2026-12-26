/* Charming Makeover — site interactions */
(function () {
  "use strict";

  var WHATSAPP_NUMBER = "916355836461"; // primary booking number (with country code, no +)

  document.documentElement.classList.remove("no-js");

  var body = document.body;
  var header = document.querySelector(".site-header");
  var navToggle = document.getElementById("navToggle");
  var nav = document.getElementById("nav");

  /* ---------- header on scroll ---------- */
  function onScroll() {
    header.classList.toggle("is-scrolled", window.scrollY > 30);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- mobile nav ---------- */
  function setNav(open) {
    body.classList.toggle("nav-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  navToggle.addEventListener("click", function () {
    setNav(!body.classList.contains("nav-open"));
  });
  nav.addEventListener("click", function (e) {
    if (e.target.closest("a")) setNav(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      setNav(false);
      closeLightbox();
    }
  });

  /* ---------- active nav link ---------- */
  var links = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]:not(.btn)'));
  var sections = links
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);

  if ("IntersectionObserver" in window) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          links.forEach(function (a) {
            a.classList.toggle("is-active", a.getAttribute("href") === "#" + entry.target.id);
          });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { navObserver.observe(s); });
  }

  /* ---------- image fallback (shows brand tile until real photos are added) ---------- */
  document.querySelectorAll("img[data-fallback]").forEach(function (img) {
    var wrap = img.closest(".media");
    if (!wrap) return;
    function missing() { wrap.classList.add("is-missing"); }
    if (img.complete && img.naturalWidth === 0) missing();
    img.addEventListener("error", missing);
    img.addEventListener("load", function () { wrap.classList.remove("is-missing"); });
  });

  /* ---------- reveal on scroll ---------- */
  var reveals = document.querySelectorAll(".reveal");
  // stagger siblings inside the same parent
  var groups = new Map();
  reveals.forEach(function (el) {
    var p = el.parentElement;
    var i = groups.get(p) || 0;
    el.style.setProperty("--d", Math.min(i * 0.09, 0.45) + "s");
    groups.set(p, i + 1);
  });

  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { revealObserver.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- service "Enquire" pre-selects service in form ---------- */
  var serviceSelect = document.getElementById("fService");
  document.querySelectorAll("[data-service]").forEach(function (a) {
    a.addEventListener("click", function () {
      var val = a.getAttribute("data-service");
      Array.prototype.forEach.call(serviceSelect.options, function (opt) {
        if (opt.value === val || opt.text === val) serviceSelect.value = opt.value;
      });
    });
  });

  /* ---------- booking form -> WhatsApp ---------- */
  var form = document.getElementById("bookForm");
  var errorEl = document.getElementById("formError");
  var dateInput = document.getElementById("fDate");

  // don't allow past dates
  var today = new Date();
  dateInput.min = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

  function formatDate(value) {
    if (!value) return "";
    var parts = value.split("-");
    var d = new Date(+parts[0], +parts[1] - 1, +parts[2]);
    return d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  }

  var fName = document.getElementById("fName");
  var fPhone = document.getElementById("fPhone");
  var fLocation = document.getElementById("fLocation");
  var fMsg = document.getElementById("fMsg");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = fName.value.trim();
    var phone = fPhone.value.trim();

    form.querySelectorAll(".field").forEach(function (f) { f.classList.remove("has-error"); });
    errorEl.textContent = "";

    var digits = phone.replace(/\D/g, "");
    if (!name) {
      fName.parentElement.classList.add("has-error");
      errorEl.textContent = "Please enter your name.";
      fName.focus();
      return;
    }
    if (digits.length < 10) {
      fPhone.parentElement.classList.add("has-error");
      errorEl.textContent = "Please enter a valid phone number.";
      fPhone.focus();
      return;
    }

    var lines = [
      "Hello Charming Makeover! ✨",
      "I'd like to book an appointment.",
      "",
      "Name: " + name,
      "Phone: " + phone,
      "Service: " + serviceSelect.value,
      "Location: " + fLocation.value
    ];
    if (dateInput.value) lines.push("Event date: " + formatDate(dateInput.value));
    if (fMsg.value.trim()) lines.push("Details: " + fMsg.value.trim());

    var url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));
    window.open(url, "_blank", "noopener");
  });

  /* ---------- gallery lightbox ---------- */
  var lightbox = document.getElementById("lightbox");
  var lbImg = document.getElementById("lbImg");
  var lbCap = document.getElementById("lbCap");
  var lastFocus = null;

  document.querySelectorAll(".g-item").forEach(function (item) {
    item.setAttribute("tabindex", "0");
    function open() {
      if (item.classList.contains("is-missing")) return;
      var img = item.querySelector("img");
      var cap = item.querySelector("figcaption");
      lastFocus = document.activeElement;
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt;
      lbCap.textContent = cap ? cap.textContent : "";
      lightbox.hidden = false;
      body.style.overflow = "hidden";
      document.getElementById("lbClose").focus();
    }
    item.addEventListener("click", open);
    item.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
    });
  });

  function closeLightbox() {
    if (lightbox.hidden) return;
    lightbox.hidden = true;
    body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox || e.target.id === "lbClose") closeLightbox();
  });

  /* ---------- footer year ---------- */
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
