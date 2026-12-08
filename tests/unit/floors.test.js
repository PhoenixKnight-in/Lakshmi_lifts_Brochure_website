import { describe, it, expect } from 'vitest';
import { floorFor, travelDirection } from '../../src/config/floors.js';
import { telHref, whatsappHref, mailHref } from '../../src/lib/contact-links.js';

describe('floor map', () => {
  it('maps routes to floors, including sub-pages', () => {
    expect(floorFor('/').code).toBe('G');
    expect(floorFor('/contact/').code).toBe('8');
    expect(floorFor('/elevators/goods').label).toBe('Elevators');
    expect(floorFor('/journal/planning-a-lift-shaft').code).toBe('6');
    expect(floorFor('/quote').label).toBe('Quote');
    expect(floorFor('/nowhere').code).toBe('B1');
  });

  it('gives the travel direction between floors', () => {
    expect(travelDirection('/', '/contact')).toBe('up');
    expect(travelDirection('/contact', '/about')).toBe('down');
    expect(travelDirection('/elevators', '/elevators/home')).toBe('none');
    expect(travelDirection('/', '/privacy')).toBe('down');
  });
});

describe('contact links', () => {
  it('builds tel, WhatsApp and mailto links from site config', () => {
    expect(telHref()).toMatch(/^tel:\+91\d{10}$/);
    expect(whatsappHref('Hi there')).toMatch(/^https:\/\/wa\.me\/91\d{10}\?text=Hi%20there$/);
    expect(mailHref('Quote', 'Two floors')).toMatch(/^mailto:.+\?subject=Quote&body=Two%20floors$/);
  });
});
