import { site } from '../config/site.js';

const real = (field) => (field && !field.demo ? field : null);

/**
 * Organization / LocalBusiness structured data built from confirmed facts only.
 * Demo phone, email and addresses are left out until the client confirms them.
 */
export function organizationLd() {
  const phone = real(site.contact.phone);
  const email = real(site.contact.email);
  const office = site.offices.find((o) => !o.demo);
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: site.name,
    url: site.url,
    description: `${site.tagline}.`,
    areaServed: ['Coimbatore', 'Tiruppur', 'Erode', 'Salem', 'Karur', 'Pollachi'],
    address: {
      '@type': 'PostalAddress',
      addressLocality: office?.city ?? site.city,
      addressRegion: site.region,
      addressCountry: 'IN',
      ...(office
        ? {
            streetAddress: [office.street, office.district].filter(Boolean).join(', '),
            ...(office.postcode ? { postalCode: office.postcode } : {}),
          }
        : {}),
    },
  };
  if (phone) ld.telephone = phone.e164;
  if (email) ld.email = email.value;
  return ld;
}

export function breadcrumbLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `${site.url}${it.path}`,
    })),
  };
}
