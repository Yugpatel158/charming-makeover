import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { site } from "@content";
import { LogoMark, Icon } from "./Icons.jsx";
import { lockScroll, scrollToTarget, startSmoothScroll, stopSmoothScroll } from "../lib/smoothScroll.js";

export const NAV = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/bridal", label: "Bridal" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
];

export function Brand({ large = false, light = false }) {
  return (
    <Link to="/" className={`brand ${large ? "brand-lg" : ""} ${light ? "brand-light" : ""}`} aria-label="Charming Makeover, home">
      <LogoMark className="brand-mark" />
      <span className="brand-text">
        <span className="brand-name">Charming</span>
        <span className="brand-sub">Makeover</span>
      </span>
    </Link>
  );
}

function ScrollManager() {
  const { pathname, hash } = useLocation();
  // smooth scrolling for the whole site
  useEffect(() => {
    startSmoothScroll();
    return stopSmoothScroll;
  }, []);
  // Clicking a link to the page you are already on glides back to the top
  // (a link to a new page starts at the top via the effect below).
  useEffect(() => {
    const onClick = (e) => {
      // (React Router marks link clicks as handled, so defaultPrevented is not checked)
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest?.("a[href]");
      if (!a || (a.target && a.target !== "_self")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin === window.location.origin && url.pathname === window.location.pathname && !url.hash) {
        scrollToTarget(0);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        // wait a frame so the page has rendered
        requestAnimationFrame(() => scrollToTarget(el, { offset: -90 }));
        return;
      }
    }
    scrollToTarget(0, { immediate: true });
  }, [pathname, hash]);
  return null;
}

/** Thin gold bar on top of the navbar showing how far the page is scrolled. */
function ScrollProgress() {
  const bar = useRef(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const ro = new ResizeObserver(onScroll);
    ro.observe(document.body);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      ro.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div className="scroll-progress" aria-hidden="true">
      <span ref={bar} />
    </div>
  );
}

function Header() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.classList.toggle("nav-open", open);
    lockScroll(open);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Inner pages start with a dark banner, so the header is light-on-dark until scrolled.
  const LIGHT_TOP = ["/", "/admin"];
  const onDark = !LIGHT_TOP.includes(pathname) && !scrolled;

  return (
    <>
    <ScrollProgress />
    {open && <div className="nav-scrim" onClick={() => setOpen(false)} aria-hidden="true" />}
    <header className={`site-header ${scrolled ? "is-scrolled" : ""} ${onDark ? "on-dark" : ""} ${open ? "menu-open" : ""}`}>
      <div className="header-inner">
        <Brand light={onDark} />

        <nav className={`nav ${open ? "is-open" : ""}`} id="main-nav" aria-label="Main">
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => `nav-link ${isActive ? "is-active" : ""}`}>
              {item.label}
            </NavLink>
          ))}
          {/* shown inside the mobile menu only */}
          <div className="nav-mobile-extra">
            <Link to="/book" className="btn btn-gold btn-block">
              Book Appointment
            </Link>
          </div>
        </nav>

        <div className="header-actions">
          <Link to="/book" className="btn btn-gold btn-sm header-cta">
            Book Appointment
          </Link>
          <button
            className={`nav-toggle ${open ? "is-open" : ""}`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="main-nav"
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
    </>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Brand large light />
          <p>Bridal &amp; occasion makeup artistry in Ahmedabad, Himmatnagar and across Gujarat.</p>
          <div className="socials">
            <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <Icon.Instagram />
            </a>
            <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <Icon.WhatsApp />
            </a>
            <a href={`tel:${site.phones[0].tel}`} aria-label="Call">
              <Icon.Phone />
            </a>
          </div>
        </div>
        <div>
          <h4>Explore</h4>
          <ul>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/bridal">Bridal Packages</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/reviews">Reviews</Link></li>
          </ul>
        </div>
        <div>
          <h4>Help</h4>
          <ul>
            <li><Link to="/book">Book Appointment</Link></li>
            <li><Link to="/faq">FAQ</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/privacy">Privacy Policy</Link></li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul className="footer-contact">
            {site.phones.map((p, i) => (
              <li key={p.tel}>
                <a href={`tel:${p.tel}`} className="fc-item">
                  <span className="fc-icon">{i === 0 ? <Icon.WhatsApp /> : <Icon.Phone />}</span>
                  <span className="fc-text">
                    <span className="fc-label">{p.label}</span>
                    <span className="fc-value">{p.display}</span>
                  </span>
                </a>
              </li>
            ))}
            <li>
              <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="fc-item">
                <span className="fc-icon">
                  <Icon.Instagram />
                </span>
                <span className="fc-text">
                  <span className="fc-label">Instagram</span>
                  <span className="fc-value">{site.instagram.handle}</span>
                </span>
              </a>
            </li>
            <li>
              <div className="fc-item">
                <span className="fc-icon">
                  <Icon.Pin />
                </span>
                <span className="fc-text">
                  <span className="fc-label">Serving</span>
                  <span className="fc-value fc-areas">
                    {site.areas.slice(0, -1).map((a, i) => (
                      <span key={a}>
                        {i > 0 && <i aria-hidden="true">✦</i>}
                        {a}
                      </span>
                    ))}
                  </span>
                  <span className="fc-sub">&amp; {site.areas[site.areas.length - 1].replace(/^All /, "all ")}</span>
                </span>
              </div>
            </li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        <p className="footer-tag">Timeless beauty, artfully crafted.</p>
      </div>
    </footer>
  );
}

function FloatingWhatsApp() {
  const text = encodeURIComponent("Hello Charming Makeover! I'd like to know more about your makeup services.");
  return (
    <a
      href={`https://wa.me/${site.whatsapp}?text=${text}`}
      className="float-wa"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <Icon.WhatsApp />
    </a>
  );
}

export default function Layout() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <ScrollManager />
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
