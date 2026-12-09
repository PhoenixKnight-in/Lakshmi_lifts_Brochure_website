/*
  Home page slider (client change round 1: "4 sliding pages with text and contact us").
  Wording is drawn from the client's own About copy. The first slide's title is the page's h1.

  The slider sits on a wall of panels (see HeroSlider). Each slide fills the large 2 × 2 panel
  with either one photograph (`photo`) or four smaller ones (`photos`), all photo slots from the
  client's brochure. `heroTiles` are the single panels around it, which stay put between slides.
*/

export const heroSlides = [
  {
    id: 'welcome',
    eyebrow: 'Welcome to Lakshmi Lifts',
    title: 'Lifts designed, built and serviced in Coimbatore',
    text: 'Reliable, safe lift solutions for homes, offices, hospitals and factories across western Tamil Nadu.',
    photo: 'home-lift-hall',
    link: { to: '/elevators', label: 'See our products' },
  },
  {
    id: 'home',
    eyebrow: 'Home lifts',
    title: 'A lift that fits the house you already have',
    text: 'Single-phase power, a shallow pit, and a glass or steel car to match your interiors.',
    photo: 'home',
    link: { to: '/elevators/home', label: 'See home lifts' },
  },
  {
    id: 'buildings',
    eyebrow: 'Passenger, hospital and commercial lifts',
    title: 'Made to measure for every building',
    text: 'Each lift is tailored to the shaft, the load and the way your building is used.',
    photo: 'passenger',
    link: { to: '/elevators/passenger', label: 'See passenger lifts' },
  },
  {
    id: 'service',
    eyebrow: 'Maintenance and repair',
    title: 'Preventive maintenance that keeps lifts running',
    text: 'Regular inspections and timely repairs keep your lift reliable for years.',
    photos: ['machine-geared', 'machine-gearless', 'cop-range', 'machine-gearless-blue'],
    link: { to: '/services', label: 'See our services' },
  },
];

/** Finishes from the brochure on the single panels beside the slides (ceiling, door, floor, rail). */
export const heroTiles = [
  'ceiling-medallion',
  'door-steel-centre',
  'handrail-brass',
  'floor-inlay',
  'ceiling-lights',
];
