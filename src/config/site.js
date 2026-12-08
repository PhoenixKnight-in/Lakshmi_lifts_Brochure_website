/*
  Business facts: the single source of truth for every phone, email, address and figure on the site.
  Anything marked `demo: true` is placeholder content for design and MUST be replaced with the
  client's real details before launch (`npm run demo-report` lists them).
*/

export const site = {
  name: 'Lakshmi Lifts',
  legalName: { value: 'Lakshmi Lifts', demo: true },
  tagline: 'Lifts designed, built and serviced in Coimbatore',
  url: import.meta.env?.VITE_SITE_URL || 'https://www.lakshmilifts.example',
  city: 'Coimbatore',
  region: 'Tamil Nadu',

  contact: {
    // DEMO: replace with the real numbers. Format: E.164 for links, display form for text.
    phone: { e164: '+910000000000', display: '+91 00000 00000', demo: true },
    servicePhone: { e164: '+910000000001', display: '+91 00000 00001', demo: true },
    whatsapp: { e164: '910000000000', demo: true },
    email: { value: 'enquiries@lakshmilifts.example', demo: true },
    hours: { value: 'Monday to Saturday, 9:00 to 18:00', demo: true },
    breakdownLine: { value: 'Breakdown calls answered every day', demo: true },
  },

  offices: [
    {
      id: 'head-office',
      label: 'Head office and works',
      street: 'Street address to be confirmed',
      district: 'Sowripalayam',
      city: 'Coimbatore',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sowripalayam+Coimbatore',
      demo: true,
    },
    {
      id: 'branch-tiruppur',
      label: 'Tiruppur branch',
      street: 'Street address to be confirmed',
      district: 'Kumaranandapuram',
      city: 'Tiruppur',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kumaranandapuram+Tiruppur',
      demo: true,
    },
  ],

  socials: [
    // DEMO: real profile URLs, or remove the entry.
    { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/', demo: true },
    { id: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/', demo: true },
    { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/', demo: true },
  ],

  stats: [
    { id: 'years', value: 25, suffix: '', label: 'years building lifts in Coimbatore', demo: true },
    {
      id: 'installs',
      value: 1200,
      suffix: '',
      label: 'lifts installed and handed over',
      demo: true,
    },
    {
      id: 'amc',
      value: 480,
      suffix: '',
      label: 'lifts on our service contracts today',
      demo: true,
    },
    {
      id: 'response',
      value: 4,
      suffix: ' h',
      label: 'average breakdown response in the city',
      demo: true,
    },
  ],

  credentials: [
    { id: 'iso', name: 'ISO 9001:2015', detail: 'Quality management certification', demo: true },
    {
      id: 'ceig',
      name: 'CEIG licensed',
      detail: 'Electrical inspectorate licence, Tamil Nadu',
      demo: true,
    },
    {
      id: 'is14665',
      name: 'IS 14665',
      detail: 'Lifts built to the Indian standard for electric lifts',
      demo: true,
    },
  ],

  whatsappMessage: 'Hello Lakshmi Lifts, I would like to discuss a lift for my building.',
};

/** Builds the line used where a business fact is still a placeholder. */
export const isDemo = (field) => Boolean(field && field.demo);
