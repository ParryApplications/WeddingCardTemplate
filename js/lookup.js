/* Normalises what a guest types so phone formats / ID casing don't matter. */
const PHONE_RE = /^[+\d\s()-]+$/;

export function normalizePhone(raw) {
  const digits = String(raw ?? '').replace(/\D/g, '');
  return digits.length >= 10 ? 'p:' + digits.slice(-10) : null;
}

export function normalizeId(raw) {
  const q = String(raw ?? '').trim().toLowerCase();
  return q ? 'i:' + q : null;
}

/** Phone-looking input → phone key, anything else → ID key; null if unusable. */
export function normalizeQuery(raw) {
  const q = String(raw ?? '').trim();
  if (!q) return null;
  return (PHONE_RE.test(q) && normalizePhone(q)) || normalizeId(q);
}
