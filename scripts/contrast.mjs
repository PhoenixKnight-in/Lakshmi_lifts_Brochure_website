// Verifies every text/ground pair the design system uses against its WCAG target.
// Reads raw values from src/styles/tokens.css so the check follows the tokens.
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../src/styles/tokens.css', import.meta.url), 'utf8');
const tokens = Object.fromEntries(
  [...css.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/gi)].map((m) => [m[1], m[2]]),
);

const lum = (hex) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const [r, g, b] = c.map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [x, y] = [lum(tokens[a]), lum(tokens[b])].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

// [text, ground, minimum, use]
const pairs = [
  ['ink', 'cream-50', 7, 'body text on page'],
  ['ink', 'cream-100', 7, 'body text on alt ground'],
  ['ink', 'cream-200', 7, 'text in inputs'],
  ['ink-2', 'cream-50', 7, 'secondary text on page'],
  ['ink-2', 'cream-100', 7, 'secondary text on alt ground'],
  ['muted', 'cream-50', 4.5, 'meta on page'],
  ['muted', 'cream-100', 4.5, 'meta on alt ground'],
  ['white', 'coral-600', 4.5, 'primary button label'],
  ['white', 'coral-700', 4.5, 'primary button hover'],
  ['coral-700', 'cream-50', 4.5, 'coral text on page'],
  ['coral-600', 'cream-50', 3, 'focus ring / coral marks on page'],
  ['cream-50', 'forest-900', 7, 'text on dark band'],
  ['forest-200', 'forest-900', 7, 'secondary text on dark band'],
  ['forest-300', 'forest-900', 4.5, 'run-on text on dark band'],
  ['cream-50', 'forest-800', 7, 'text on primary forest'],
  ['coral-500', 'forest-900', 3, 'coral marks on dark'],
  ['forest-800', 'cream-50', 7, 'forest links on page'],
  ['danger', 'cream-50', 4.5, 'error text'],
  ['white', 'brand-whatsapp', 4.5, 'WhatsApp floating button label'],
  ['white', 'brand-call', 4.5, 'Call floating button label'],
  ['white', 'brand-instagram', 4.5, 'Instagram floating button label'],
  ['cream-50', 'forest-950', 7, 'hero slider text on the darkest scrim'],
];

let failed = 0;
for (const [fg, bg, min, use] of pairs) {
  if (!tokens[fg] || !tokens[bg]) {
    console.log(`MISSING  ${fg} on ${bg}`);
    failed++;
    continue;
  }
  const r = ratio(fg, bg);
  const ok = r >= min;
  if (!ok) failed++;
  console.log(
    `${ok ? 'pass' : 'FAIL'}  ${r.toFixed(2).padStart(5)}:1 (min ${min})  ${fg} on ${bg} — ${use}`,
  );
}
if (failed) {
  console.error(`\n${failed} pair(s) below target`);
  process.exit(1);
}
console.log('\nAll contrast pairs pass');
