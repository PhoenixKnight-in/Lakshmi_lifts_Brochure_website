/* Modernization content: general engineering guidance, no business claims. */

export const signs = [
  'The car stops above or below the landing',
  'Breakdowns more than once a month',
  'Manual doors, or doors that slam',
  'Spare parts no longer made for the controller',
  'No rescue to the nearest floor in a power cut',
  'A noisy machine room or a jerky ride',
];

export const upgrades = [
  {
    id: 'controller',
    title: 'Controller',
    text: 'A microprocessor controller replaces relay panels: smoother starts, fault logs and parts that are still made.',
  },
  {
    id: 'drive',
    title: 'Drive and machine',
    text: 'A variable-frequency drive, and where it pays back, a gearless machine that uses less power.',
  },
  {
    id: 'doors',
    title: 'Doors',
    text: 'Manual gates converted to automatic sliding doors with a full-height light curtain.',
  },
  {
    id: 'car',
    title: 'Car interior',
    text: 'New wall panels, ceiling, lighting and flooring inside the existing car frame.',
  },
  {
    id: 'panels',
    title: 'Operating panels',
    text: 'Car and landing panels with clear floor indicators, braille buttons and an alarm.',
  },
  {
    id: 'safety',
    title: 'Safety devices',
    text: 'Automatic rescue device, overload sensing and a tested safety gear and governor.',
  },
];

export const stages = [
  {
    step: '01',
    title: 'Inspect',
    text: 'We survey the lift and list what can stay and what has to change.',
  },
  {
    step: '02',
    title: 'Plan the shutdown',
    text: 'Parts are made before work starts, so the lift is out of service only while they are fitted.',
  },
  {
    step: '03',
    title: 'Fit and test',
    text: 'Controller, drive and doors go in, then load, levelling and rescue tests.',
  },
  {
    step: '04',
    title: 'Hand back',
    text: 'Inspectorate approval where needed, and the lift joins our service contract.',
  },
];
