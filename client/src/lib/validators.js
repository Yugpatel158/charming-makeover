/*
 * Client-side validators. They mirror server/src/lib/validate.js so visitors get
 * instant feedback. The server still checks everything.
 * Each returns an error message, or "" when the value is valid.
 */

export const validators = {
  name(v) {
    const s = v.trim().replace(/\s+/g, " ");
    if (!s) return "Please enter your name";
    if (s.length < 2) return "Name must be at least 2 characters";
    if (s.length > 60) return "Name must be at most 60 characters";
    if (!/^[\p{L}\p{M}][\p{L}\p{M} .'-]*$/u.test(s)) return "Name can only contain letters and spaces";
    return "";
  },

  /** Indian mobile entered after a fixed +91 prefix: exactly 10 digits, starting 6–9. */
  mobile10(v) {
    const d = String(v).trim();
    if (!d) return "Please enter your mobile number";
    if (!/^\d+$/.test(d)) return "Mobile number can only contain digits";
    if (d.length !== 10) return `Mobile number must be exactly 10 digits (${d.length}/10)`;
    if (!/^[6-9]/.test(d)) return "Mobile number must start with 6, 7, 8 or 9";
    return "";
  },

  email(v) {
    const s = v.trim();
    if (!s) return "Please enter your email address";
    if (s.length > 160 || !/^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/.test(s) || s.includes("..")) {
      return "Enter a valid email address";
    }
    return "";
  },

  required(label) {
    return (v) => (String(v).trim() ? "" : `Please choose ${label}`);
  },

  maxLength(n) {
    return (v) => (v.length > n ? `Must be at most ${n} characters` : "");
  },
};

/** Runs a { field: validatorFn } map over values. Returns { field: message } for invalid fields. */
export function validateAll(schema, values) {
  const errors = {};
  for (const [field, fn] of Object.entries(schema)) {
    const msg = fn(values[field] ?? "");
    if (msg) errors[field] = msg;
  }
  return errors;
}
