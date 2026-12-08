/*
  Business facts: the single source of truth for every phone, email, address and figure on the site.
  Anything marked `demo: true` is placeholder content for design and MUST be replaced with the
  client's real details before launch (`npm run demo-report` lists them).
  Real values below came from the client's change document (2026-12-08).
*/

export const site = {
  name: 'Lakshmi Lifts',
  legalName: { value: 'Lakshmi Lifts', demo: true },
  tagline: 'Lifts designed, built and serviced in Coimbatore',
  url: import.meta.env?.VITE_SITE_URL || 'https://www.lakshmilifts.example',
  city: 'Coimbatore',
  region: 'Tamil Nadu',

  contact: {
    // Format: E.164 for links, display form for text.
    phone: { e164: '+917339147773', display: '+91 73391 47773' },
    phone2: { e164: '+917339417773', display: '+91 73394 17773' },
    // DEMO: assumed to be the first number until the client confirms which one has WhatsApp.
    whatsapp: { e164: '917339147773', demo: true },
    email: { value: 'lakshmiliftscbe@gmail.com' },
    hours: { value: 'Monday to Saturday, 9:00 to 18:00', demo: true },
    breakdownLine: { value: 'Breakdown calls answered every day', demo: true },
  },

  offices: [
    {
      id: 'office',
      label: 'Office',
      street: null, // street and door number not supplied yet
      district: 'Chinniyampalayam',
      city: 'Coimbatore',
      postcode: '641062',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Chinniyampalayam+Coimbatore+641062',
    },
  ],

  socials: [
    // DEMO: real profile URLs from the client, or remove the entry.
    { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/', demo: true },
    { id: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/', demo: true },
    { id: 'twitter', label: 'Twitter', url: 'https://x.com/', demo: true },
  ],

  // Figures supplied by the client ("Milestones" in the change document).
  stats: [
    { id: 'customers', value: 50, suffix: '', label: 'happy customers' },
    { id: 'satisfied', value: 100, suffix: '%', label: 'satisfied customers' },
  ],

  // The client's own statement, shown beside the figures.
  promise: {
    title: 'We provide quality products and services',
    text: 'Our team of experts works with the latest tools and technologies to deliver high-performance, comfortable vertical transportation to your building.',
  },

  // The client's brochure (Brochure/ folder, 2026-12-09), served as-is from public/downloads.
  // The cover image is page 1 rendered to src/assets/photos/brochure-cover.jpg. If the PDF is
  // replaced, update size, pages and contents, and re-render the cover.
  brochure: {
    file: '/downloads/lakshmi-lifts-brochure.pdf',
    size: '740 KB',
    pages: 8,
    contents: [
      'About Lakshmi Lifts, our vision and mission',
      'Passenger, hospital, goods, MRL, hydraulic and home lifts',
      'Cabin and door finishes',
      'False ceilings, floorings and hand rails',
      'Operating panels, machines and safety components',
      'Load capacity and dimension tables',
    ],
  },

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

/** One-line address of an office: "Chinniyampalayam, Coimbatore 641062". */
export const officeLine = (o) =>
  [o.street, o.district, [o.city, o.postcode].filter(Boolean).join(' ')].filter(Boolean).join(', ');
