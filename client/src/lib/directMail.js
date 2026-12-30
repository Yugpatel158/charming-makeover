/**
 * Backup delivery for the contact and booking forms. When the server can't send
 * an enquiry (email not configured or down), the browser sends it straight to
 * the studio inbox through FormSubmit (https://formsubmit.co), a free email
 * relay that needs no account. The visitor's own email app is never opened.
 *
 * FormSubmit asks the inbox owner to confirm once: the first enquiry sent this
 * way triggers an "Activate form" email to the studio inbox, and enquiries are
 * delivered after that link is clicked.
 */
import { site } from "@content";

const ENDPOINT = `https://formsubmit.co/ajax/${site.email}`;

/**
 * Sends `fields` (label → value) to the studio inbox.
 * Returns true when FormSubmit accepted the email.
 */
export async function sendDirect({ subject, replyTo, fields }) {
  const payload = {
    _subject: subject,
    _template: "table",
    _captcha: "false",
    ...(replyTo ? { _replyto: replyTo } : {}),
  };
  for (const [label, value] of Object.entries(fields)) {
    if (value !== undefined && value !== null && String(value).trim() !== "") payload[label] = String(value).trim();
  }

  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    return res.ok && String(data.success) === "true";
  } catch {
    return false;
  }
}
