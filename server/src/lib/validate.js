/**
 * Minimal schema validation (no extra dependency).
 * A schema maps field -> rule. Returns { data, errors }.
 */

const clean = (v) => (typeof v === "string" ? v.trim().replace(/\s+/g, " ") : v);

export const rules = {
  text: ({ required = false, min = 0, max = 200 } = {}) => (raw) => {
    const v = clean(raw ?? "");
    if (typeof v !== "string") return { error: "Must be text" };
    if (!v) return required ? { error: "This field is required" } : { value: "" };
    if (v.length < min) return { error: `Must be at least ${min} characters` };
    if (v.length > max) return { error: `Must be at most ${max} characters` };
    return { value: v };
  },

  longText: ({ required = false, max = 2000 } = {}) => (raw) => {
    const v = typeof raw === "string" ? raw.trim() : "";
    if (!v) return required ? { error: "This field is required" } : { value: "" };
    if (v.length > max) return { error: `Must be at most ${max} characters` };
    return { value: v };
  },

  phone: ({ required = true } = {}) => (raw) => {
    const v = clean(raw ?? "");
    if (!v) return required ? { error: "Phone number is required" } : { value: "" };
    const digits = String(v).replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 13 || !/^[+\d\s()-]+$/.test(v)) {
      return { error: "Enter a valid phone number" };
    }
    return { value: v };
  },

  email: ({ required = false } = {}) => (raw) => {
    const v = clean(raw ?? "");
    if (!v) return required ? { error: "Email is required" } : { value: "" };
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || v.length > 160) return { error: "Enter a valid email" };
    return { value: v.toLowerCase() };
  },

  oneOf: (options, { required = true } = {}) => (raw) => {
    const v = clean(raw ?? "");
    if (!v) return required ? { error: "Please choose an option" } : { value: "" };
    if (!options.includes(v)) return { error: "Invalid option" };
    return { value: v };
  },

  int: ({ required = false, min = -Infinity, max = Infinity } = {}) => (raw) => {
    if (raw === undefined || raw === null || raw === "") return required ? { error: "Required" } : { value: null };
    const n = Number(raw);
    if (!Number.isInteger(n) || n < min || n > max) return { error: `Must be a number from ${min} to ${max}` };
    return { value: n };
  },

  // YYYY-MM-DD, not in the past, at most ~2 years ahead
  futureDate: ({ required = false } = {}) => (raw) => {
    const v = clean(raw ?? "");
    if (!v) return required ? { error: "Please choose a date" } : { value: "" };
    if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return { error: "Invalid date" };
    const d = new Date(`${v}T00:00:00`);
    if (Number.isNaN(d.getTime())) return { error: "Invalid date" };
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (d < today) return { error: "Date cannot be in the past" };
    const limit = new Date(today);
    limit.setFullYear(limit.getFullYear() + 2);
    if (d > limit) return { error: "Please choose a date within the next 2 years" };
    return { value: v };
  },
};

export function validate(schema, body = {}) {
  const data = {};
  const errors = {};
  for (const [field, rule] of Object.entries(schema)) {
    const { value, error } = rule(body[field]);
    if (error) errors[field] = error;
    else data[field] = value;
  }
  return { data, errors: Object.keys(errors).length ? errors : null };
}
