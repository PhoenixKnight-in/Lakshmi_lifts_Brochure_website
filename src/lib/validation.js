/*
  Field rules. Each rule returns an error message or '' and receives (value, allValues).
  Messages say what to do, not what went wrong.
*/

export const required =
  (msg = 'Fill in this field') =>
  (v) =>
    (Array.isArray(v) ? v.length : String(v ?? '').trim()) ? '' : msg;

/** Indian mobile or landline: 10 digits after an optional +91 / 0, spaces and dashes allowed. */
export const phone =
  (msg = 'Enter a 10-digit phone number, for example 98765 43210') =>
  (v) => {
    if (!v) return '';
    const digits = String(v)
      .replace(/[\s-()]/g, '')
      .replace(/^(\+91|91|0)/, '');
    return /^\d{10}$/.test(digits) ? '' : msg;
  };

export const email =
  (msg = 'Enter an email address like name@example.com') =>
  (v) =>
    !v || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v).trim()) ? '' : msg;

export const maxLength = (n, msg) => (v) =>
  !v || String(v).length <= n ? '' : (msg ?? `Keep this under ${n} characters`);

export const range = (min, max, msg) => (v) => {
  if (v === '' || v == null) return '';
  const n = Number(v);
  return Number.isInteger(n) && n >= min && n <= max
    ? ''
    : (msg ?? `Enter a number from ${min} to ${max}`);
};

export const checked =
  (msg = 'Tick this box to continue') =>
  (v) =>
    v ? '' : msg;

/** Runs the rules for the given field names and returns { name: message } for failures. */
export function validate(schema, values, names = Object.keys(schema)) {
  const errors = {};
  for (const name of names) {
    for (const rule of schema[name] ?? []) {
      const msg = rule(values[name], values);
      if (msg) {
        errors[name] = msg;
        break;
      }
    }
  }
  return errors;
}

/** Normalises a phone number to +91XXXXXXXXXX for delivery. */
export const normalisePhone = (v) => {
  const digits = String(v ?? '')
    .replace(/[\s-()]/g, '')
    .replace(/^(\+91|91|0)/, '');
  return digits ? `+91${digits}` : '';
};
