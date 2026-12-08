import { site } from '../config/site.js';

export const telHref = (phone = site.contact.phone) => `tel:${phone.e164}`;

export const mailHref = (subject, body) => {
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const q = params.toString().replace(/\+/g, '%20');
  return `mailto:${site.contact.email.value}${q ? `?${q}` : ''}`;
};

export const whatsappHref = (text = site.whatsappMessage) =>
  `https://wa.me/${site.contact.whatsapp.e164}?text=${encodeURIComponent(text)}`;
