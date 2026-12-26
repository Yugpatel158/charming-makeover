import { Link } from "react-router-dom";
import { LogoMark } from "../components/Icons.jsx";
import { usePageMeta } from "../hooks/usePageMeta.js";

export default function NotFound() {
  usePageMeta("Page not found", "", { noindex: true });
  return (
    <section className="notfound">
      <LogoMark className="notfound-mark" />
      <p className="eyebrow">Error 404</p>
      <h1 className="section-title">
        This page has had a <em>makeover</em>
      </h1>
      <p>The page you're looking for doesn't exist or has moved.</p>
      <div className="hero-actions">
        <Link to="/" className="btn btn-gold">
          Back to Home
        </Link>
        <Link to="/contact" className="btn btn-outline-light">
          Contact Us
        </Link>
      </div>
    </section>
  );
}
