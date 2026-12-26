/**
 * Luxury artwork shown in the home hero arch until a real hero photo is added:
 * gold-foil monogram inside a slowly turning seal, on dark satin with sparkles.
 */
const SEAL_TEXT = "BRIDAL ✦ ENGAGEMENT ✦ RECEPTION ✦ PARTY ✦ HD MAKEUP ✦ ";

function Sparkle({ className }) {
  return (
    <svg className={`sparkle ${className}`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0 C12.6 7.2 16.8 11.4 24 12 C16.8 12.6 12.6 16.8 12 24 C11.4 16.8 7.2 12.6 0 12 C7.2 11.4 11.4 7.2 12 0Z" />
    </svg>
  );
}

export default function HeroArt() {
  return (
    <div className="hero-art" aria-hidden="true">
      <span className="hero-art-sheen" />
      <div className="seal">
        <svg className="seal-ring" viewBox="0 0 300 300">
          <defs>
            <path id="seal-path" d="M150 150 m-118 0 a118 118 0 1 1 236 0 a118 118 0 1 1 -236 0" />
            <linearGradient id="seal-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#a87c2e" />
              <stop offset=".45" stopColor="#f1d89a" />
              <stop offset="1" stopColor="#a17530" />
            </linearGradient>
          </defs>
          <circle cx="150" cy="150" r="142" className="seal-line" />
          <circle cx="150" cy="150" r="96" className="seal-line" />
          <text className="seal-text">
            <textPath href="#seal-path" textLength="736" lengthAdjust="spacing">
              {SEAL_TEXT}
            </textPath>
          </text>
        </svg>
        <div className="seal-core">
          <span className="mono">CM</span>
          <span className="mono-rule" />
          <span className="mono-sub">Makeup Artist</span>
        </div>
      </div>
      <Sparkle className="s1" />
      <Sparkle className="s2" />
      <Sparkle className="s3" />
      <Sparkle className="s4" />
    </div>
  );
}
