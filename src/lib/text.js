/** URL-safe id from a heading. */
export const slugify = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** Reading time in minutes at 200 words a minute, at least one. */
export const readingMinutes = (blocks) => {
  const words = blocks
    .flatMap((b) => (b.items ? b.items : [b.text]))
    .join(' ')
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
};

export const dateFmt = new Intl.DateTimeFormat('en-IN', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});
