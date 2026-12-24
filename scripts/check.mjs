#!/usr/bin/env node
/* Validates js/guests.js against js/config.js and prints each guest's personal link.
 *   node scripts/check.mjs
 */
import { fileURLToPath } from 'node:url';
import { join, dirname } from 'node:path';
import guests from '../js/guests.js';
import config from '../js/config.js';
import { normalizeId, normalizePhone } from '../js/lookup.js';

const eventIds = new Set(config.events.map((e) => e.id));
const seen = new Map(), errors = [];
const claim = (key, label, i) => {
  if (!key) return;
  if (seen.has(key)) errors.push(`#${i + 1} ${label} already used by guest #${seen.get(key) + 1}`);
  else seen.set(key, i);
};
guests.forEach((g, i) => {
  if (!g.name) errors.push(`#${i + 1}: missing name`);
  if (!g.id) errors.push(`#${i + 1} (${g.name}): missing id`);
  claim(normalizeId(g.id), `id "${g.id}"`, i);
  [].concat(g.phone || []).filter(Boolean).forEach((p) => {
    if (!normalizePhone(p)) errors.push(`#${i + 1}: phone "${p}" has fewer than 10 digits`);
    claim(normalizePhone(p), `phone "${p}"`, i);
  });
  (g.events || []).forEach((e) => { if (!eventIds.has(e)) errors.push(`#${i + 1}: unknown event "${e}" (valid: ${[...eventIds].join(', ')})`); });
});
if (errors.length) { errors.forEach((e) => console.error('✖', e)); process.exit(1); }

console.log(`✔ ${guests.length} guests OK\n\nname,phone,link`);
for (const g of guests) {
  console.log(`"${g.name}","${[].concat(g.phone || []).join(' | ')}",${config.siteUrl.replace(/\/$/, '')}/?id=${encodeURIComponent(g.id)}`);
}
