import { describe, it, expect } from 'vitest';
import { floorFor, travelDirection } from '../../src/config/floors.js';
import { telHref, whatsappHref, mailHref } from '../../src/lib/contact-links.js';

describe('floor map', () => {
  it('maps routes to floors, including sub-pages', () => {
    expect(floorFor('/').code).toBe('G');
    expect(floorFor('/elevators/goods').label).toBe('Products');
    expect(floorFor('/elevators/hydraulic').code).toBe('2');
    expect(floorFor('/services').code).toBe('3');
    expect(floorFor('/certificates').code).toBe('4');
    expect(floorFor('/brochure').code).toBe('5');
    expect(floorFor('/contact/').code).toBe('7');
    expect(floorFor('/quote').label).toBe('Quote');
    expect(floorFor('/quote').code).toBe('7');
    expect(floorFor('/nowhere').code).toBe('B1');
  });

  it('treats the removed pages as unknown floors', () => {
    for (const gone of ['/designs', '/journal', '/journal/planning-a-lift-shaft', '/modernization'])
      expect(floorFor(gone).code).toBe('B1');
  });

  it('gives the travel direction between floors', () => {
    expect(travelDirection('/', '/contact')).toBe('up');
    expect(travelDirection('/contact', '/about')).toBe('down');
    expect(travelDirection('/certificates', '/brochure')).toBe('up');
    expect(travelDirection('/elevators', '/elevators/home')).toBe('none');
    expect(travelDirection('/', '/privacy')).toBe('down');
  });
});

describe('contact links', () => {
  it('builds tel, WhatsApp and mailto links from site config', () => {
    expect(telHref()).toBe('tel:+917339147773');
    expect(whatsappHref('Hi there')).toMatch(/^https:\/\/wa\.me\/91\d{10}\?text=Hi%20there$/);
    expect(mailHref('Quote', 'Two floors')).toMatch(
      /^mailto:lakshmiliftscbe@gmail\.com\?subject=Quote&body=Two%20floors$/,
    );
  });
});
