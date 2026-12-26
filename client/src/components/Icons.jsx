/* Brand emblem and line icons (inline SVG, inherit currentColor). */

export function LogoMark({ className = "", title }) {
  return (
    <svg className={className} viewBox="0 0 120 120" role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      <path d="M104.4 52.1 A46 46 0 1 1 71.9 19.6" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <path fill="currentColor" d="M66 39 C70 43 71 48 71 52 L73 57 L77 62 L73 64 L74 66.5 L72 68 L73.5 70 C72 74 70 76 66 77 C64 77.5 63 79 63 84 L62 92 C60.6 92.4 59.2 92.5 57.8 92.3 C58.6 85 57.8 78.5 56.6 72.5 C57.2 61 60 49 66 39 Z" />
      <path fill="currentColor" d="M63 38.6 C57.5 49 54 60.5 53.6 72.4 C54.6 79 55 86 54.6 92.4 C48 91 42 86 39 79 C35 70 37 58 43 49 C48 42 55 38.6 63 38.6 Z" />
      <path fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" d="M40 60 C38 48 46 38 58 34" />
      <path fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" d="M36 70 C31 56 38 42 50 36" />
      <g fill="currentColor">
        <path transform="translate(60 35) rotate(-38)" d="M0 0 C4 -6 4 -13 0 -19 C-4 -13 -4 -6 0 0 Z" />
        <path transform="translate(62 34) rotate(2)" d="M0 0 C4.6 -7 4.6 -15 0 -22 C-4.6 -15 -4.6 -7 0 0 Z" />
        <path transform="translate(64 35) rotate(42)" d="M0 0 C4 -6 4 -13 0 -19 C-4 -13 -4 -6 0 0 Z" />
      </g>
    </svg>
  );
}

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" };

export const Icon = {
  WhatsApp: (p) => (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...p}>
      <path fill="currentColor" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm0 18.15a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.23 8.23 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 4.54 0 8.23 3.7 8.23 8.24 0 4.55-3.7 8.24-8.24 8.24Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  ),
  Phone: (p) => (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...p}>
      <path {...stroke} d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z" />
    </svg>
  ),
  Instagram: (p) => (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...p}>
      <g {...stroke}>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
      </g>
      <circle cx="17.4" cy="6.6" r=".9" fill="currentColor" />
    </svg>
  ),
  Pin: (p) => (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...p}>
      <g {...stroke}>
        <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
        <circle cx="12" cy="9.5" r="2.5" />
      </g>
    </svg>
  ),
  Mail: (p) => (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...p}>
      <g {...stroke}>
        <rect x="3" y="5" width="18" height="14" rx="2.5" />
        <path d="m4 7 8 6 8-6" />
      </g>
    </svg>
  ),
  Clock: (p) => (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...p}>
      <g {...stroke}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </g>
    </svg>
  ),
  Arrow: (p) => (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...p}>
      <path {...stroke} d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  ),
  Check: (p) => (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...p}>
      <path {...stroke} d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  ),
  Star: ({ filled = true, ...p }) => (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...p}>
      <path
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
        d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"
      />
    </svg>
  ),
  Close: (p) => (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...p}>
      <path {...stroke} d="M6 6l12 12M18 6 6 18" />
    </svg>
  ),
};

/* Service illustrations */
const serviceIcons = {
  bridal: (
    <g>
      <path d="M24 6c-5 6-12 8-12 18a12 12 0 0 0 24 0C36 14 29 12 24 6Z" />
      <path d="M24 14v24M18 22l6 6 6-6" />
    </g>
  ),
  rings: (
    <g>
      <circle cx="18" cy="28" r="9" />
      <circle cx="30" cy="28" r="9" />
      <path d="M20 12l4-5 4 5-4 5z" />
    </g>
  ),
  sparkle: (
    <g>
      <path d="M24 5l3.5 9.5L37 18l-9.5 3.5L24 31l-3.5-9.5L11 18l9.5-3.5z" />
      <path d="M36 30l1.6 4.4L42 36l-4.4 1.6L36 42l-1.6-4.4L30 36l4.4-1.6z" />
    </g>
  ),
  camera: (
    <g>
      <rect x="8" y="14" width="32" height="22" rx="4" />
      <circle cx="24" cy="25" r="6.5" />
      <path d="M17 14l2.5-5h9L31 14" />
    </g>
  ),
  hair: (
    <g>
      <path d="M14 40c-4-10 0-24 10-30 10 6 14 20 10 30" />
      <path d="M19 38c-1-8 1-16 5-21 4 5 6 13 5 21" />
      <circle cx="24" cy="8" r="2" />
    </g>
  ),
  drape: (
    <g>
      <path d="M16 6c-2 10 2 16 8 20s8 10 6 16" />
      <path d="M28 6c3 8 0 14-4 17" />
      <path d="M12 42h24" />
    </g>
  ),
};

export function ServiceIcon({ name }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.3">
      {serviceIcons[name] || serviceIcons.sparkle}
    </svg>
  );
}
