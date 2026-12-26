/**
 * Email notifications for new enquiries and bookings (via SMTP, e.g. Gmail).
 * Configure SMTP_USER / SMTP_PASS (and optionally MAIL_TO) in the environment.
 */
import nodemailer from "nodemailer";
import { config } from "../config.js";

let transport;

export function mailEnabled() {
  return Boolean(config.smtp.user && config.smtp.pass);
}

function getTransport() {
  if (!transport) {
    transport = nodemailer.createTransport({
      host: config.smtp.host,
      port: config.smtp.port,
      secure: config.smtp.port === 465,
      auth: { user: config.smtp.user, pass: config.smtp.pass },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    });
  }
  return transport;
}

const esc = (v) =>
  String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

function formatDate(iso) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}

/** Branded HTML email with a table of fields. */
function layout(title, rows, note = "") {
  const body = rows
    .filter(([, v]) => v !== undefined && v !== null && String(v).trim() !== "")
    .map(
      ([k, v, raw]) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #eee5d3;color:#8a7a5c;font-size:12px;letter-spacing:.12em;text-transform:uppercase;white-space:nowrap;vertical-align:top">${esc(k)}</td>
          <td style="padding:10px 14px;border-bottom:1px solid #eee5d3;color:#1a1a1a;font-size:15px;white-space:pre-wrap">${raw ? v : esc(v)}</td>
        </tr>`
    )
    .join("");
  return `<!doctype html><html><body style="margin:0;background:#f6f2ea;font-family:Arial,Helvetica,sans-serif">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f6f2ea;padding:24px 0">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #eadfca">
        <tr><td style="background:#0c0c0c;padding:22px 26px">
          <div style="font-family:Georgia,serif;color:#e4c47c;font-size:22px;letter-spacing:.14em">CHARMING</div>
          <div style="color:#d8cdb5;font-size:10px;letter-spacing:.6em;margin-top:4px">MAKEOVER</div>
        </td></tr>
        <tr><td style="padding:24px 26px 6px">
          <h1 style="margin:0;font-family:Georgia,serif;font-weight:normal;font-size:24px;color:#1a1a1a">${esc(title)}</h1>
          ${note ? `<p style="margin:8px 0 0;color:#6f695f;font-size:14px">${note}</p>` : ""}
        </td></tr>
        <tr><td style="padding:12px 12px 20px">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${body}</table>
        </td></tr>
        <tr><td style="background:#faf8f3;padding:14px 26px;color:#9a8f7c;font-size:12px">Sent from the Charming Makeover website</td></tr>
      </table>
    </td></tr>
  </table></body></html>`;
}

const telLink = (phone) => `<a href="tel:${esc(String(phone).replace(/[^\d+]/g, ""))}" style="color:#9e7632">${esc(phone)}</a>`;
const waLink = (phone) => {
  let d = String(phone).replace(/\D/g, "");
  if (d.length === 10) d = `91${d}`;
  return `<a href="https://wa.me/${d}" style="color:#9e7632">Chat on WhatsApp</a>`;
};

export function buildContactEmail(msg) {
  const text = [
    `New enquiry from the website`,
    ``,
    `Name: ${msg.name}`,
    `Mobile: ${msg.phone}`,
    `Email: ${msg.email}`,
    `Subject: ${msg.subjectTitle}`,
    `Message: ${msg.message || "(no message)"}`,
  ].join("\n");
  return {
    subject: `New enquiry: ${msg.subjectTitle} | ${msg.name}`,
    replyTo: msg.email,
    text,
    html: layout(
      "New website enquiry",
      [
        ["Name", msg.name],
        ["Mobile", `${telLink(msg.phone)} &nbsp;·&nbsp; ${waLink(msg.phone)}`, true],
        ["Email", `<a href="mailto:${esc(msg.email)}" style="color:#9e7632">${esc(msg.email)}</a>`, true],
        ["Subject", msg.subjectTitle],
        ["Message", msg.message || "(no message)"],
      ],
      "Reply to this email to answer the customer directly."
    ),
  };
}

export function buildBookingEmail(b) {
  const where = b.location === "Other city in Gujarat" ? b.city : b.location;
  const when = `${formatDate(b.date)}${b.time ? `, ${b.time}` : ""}`;
  const text = [
    `New appointment request (${b.reference})`,
    ``,
    `Name: ${b.name}`,
    `Phone: ${b.phone}`,
    b.email ? `Email: ${b.email}` : "",
    `Service: ${b.serviceTitle}`,
    `Date: ${when}`,
    `Location: ${where}${b.venue ? ` (${b.venue})` : ""}`,
    `People: ${b.people}`,
    b.message ? `Details: ${b.message}` : "",
  ]
    .filter(Boolean)
    .join("\n");
  return {
    subject: `New booking ${b.reference}: ${b.serviceTitle} on ${formatDate(b.date)} | ${b.name}`,
    replyTo: b.email || undefined,
    text,
    html: layout(
      `New appointment request · ${b.reference}`,
      [
        ["Name", b.name],
        ["Phone", `${telLink(b.phone)} &nbsp;·&nbsp; ${waLink(b.phone)}`, true],
        ["Email", b.email ? `<a href="mailto:${esc(b.email)}" style="color:#9e7632">${esc(b.email)}</a>` : "", true],
        ["Service", b.serviceTitle],
        ["Event date", when],
        ["Location", `${where}${b.venue ? ` (${b.venue})` : ""}`],
        ["People", b.people],
        ["Details", b.message],
      ],
      "Confirm availability with the customer by call or WhatsApp."
    ),
  };
}

/** Sends an email to the studio inbox. Returns true when sent. */
export async function notify(message) {
  if (!mailEnabled()) {
    console.warn("[mail] SMTP not configured, skipping email:", message.subject);
    return false;
  }
  try {
    await getTransport().sendMail({
      from: `"Charming Makeover Website" <${config.smtp.user}>`,
      to: config.mailTo,
      ...message,
    });
    return true;
  } catch (err) {
    console.error("[mail] send failed:", err.message);
    return false;
  }
}
