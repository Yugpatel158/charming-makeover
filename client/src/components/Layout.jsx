import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { site } from "@content";
import { LogoMark, Icon } from "./Icons.jsx";

export const NAV = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/bridal", label: "Bridal" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/reviews", label: "Reviews" },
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
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        // wait a frame so the page has rendered
        requestAnimationFrame(() => el.scrollIntoView({ behavior: "smooth", block: "start" }));
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash]);
  return null;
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
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Inner pages start with a dark banner, so the header is light-on-dark until scrolled.
  const LIGHT_TOP = ["/", "/admin"];
  const onDark = !LIGHT_TOP.includes(pathname) && !scrolled;

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""} ${onDark ? "on-dark" : ""}`}>
      <div className="container header-inner">
        <Brand light={onDark || open} />
        <nav className={`nav ${open ? "is-open" : ""}`} id="main-nav" aria-label="Main">
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => (isActive ? "is-active" : "")}>
              {item.label}
            </NavLink>
          ))}
          <Link to="/book" className="btn btn-gold btn-sm nav-cta">
            Book Appointment
          </Link>
          <div className="nav-mobile-contact">
            {site.phones.map((p) => (
              <a key={p.tel} href={`tel:${p.tel}`}>
                {p.display}
              </a>
            ))}
          </div>
        </nav>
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
    </header>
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
            <li><Link to="/portfolio">Portfolio</Link></li>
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
