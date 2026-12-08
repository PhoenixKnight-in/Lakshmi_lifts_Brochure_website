/*
  Certificates shown on /certificates (view only, never downloadable).
  DEMO until the client sends the scans. To add one:
    1. put the scan in certificates-src/<id>.jpg (or .png) — that folder is git-ignored and never served;
    2. run `npm run certificates` — it writes a watermarked, reduced copy to src/assets/certificates/<id>.webp;
    3. fill in `number` and `issuer` below and remove `demo`.
  Only the watermarked copy is ever published.
*/

export const certificates = [
  {
    id: 'iso',
    title: 'ISO 9001:2015',
    detail: 'Quality management certification',
    issuer: null,
    number: null,
    demo: true,
  },
  {
    id: 'ceig',
    title: 'CEIG licence',
    detail: 'Electrical inspectorate licence, Tamil Nadu',
    issuer: null,
    number: null,
    demo: true,
  },
  {
    id: 'is14665',
    title: 'IS 14665',
    detail: 'Lifts built to the Indian standard for electric lifts',
    issuer: null,
    number: null,
    demo: true,
  },
];
