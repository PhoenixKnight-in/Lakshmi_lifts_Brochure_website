/*
  The four service groups. Anchors are used by the home page, footer and /services.
  `photos` are four brochure photo slots shown as a 2 Ã— 2 grid on /services (the home page shows
  the first of each). The repair chapter shows `before` / `after` in the comparison slider instead.
*/

export const services = [
  {
    id: 'design-manufacturing',
    number: '01',
    name: 'Design and manufacturing',
    line: 'Drawn for your shaft, built in our works',
    photos: ['cabin-wooden', 'door-painted-auto', 'ceiling-medallion', 'handrail-brass'],
    text: 'We start from the building: traffic, shaft size, power supply and the look of the lobby. Cars, frames and doors are then fabricated to that drawing rather than picked from a catalogue.',
    items: [
      'Traffic and shaft study',
      'Car and door fabrication',
      'Drive and controller selection',
      'Finishes to your interiors',
    ],
  },
  {
    id: 'sales-installation',
    number: '02',
    name: 'Sales and installation',
    line: 'One team from site survey to handover',
    photos: ['guide-rails', 'machine-gearless', 'machine-geared', 'cop-range'],
    text: 'The same engineer surveys the site, plans the installation with your contractor and stays until the lift is tested and handed over with its inspectorate approval.',
    items: [
      'Site survey and shaft check',
      'Rail and machine installation',
      'Load and safety testing',
      'Inspectorate approval and handover',
    ],
  },
  {
    id: 'maintenance',
    number: '03',
    name: 'Service and maintenance',
    line: 'Monthly visits and a breakdown line that answers',
    photos: ['governor', 'machine-gearless-blue', 'cop-buttons', 'handrail-steel'],
    text: 'Annual maintenance contracts cover scheduled visits, lubrication, safety checks and breakdown call-outs, with a logbook kept in the machine room so you can see what was done.',
    items: [
      'Monthly preventive visits',
      'Safety gear and brake checks',
      'Breakdown call-outs',
      'Service logbook',
    ],
  },
  {
    id: 'repair',
    number: '04',
    name: 'Repair and modernization',
    line: 'Keep the shaft, replace what has worn out',
    photos: ['controller', 'door-swing', 'door-painted-auto', 'cop-red'],
    // Not one real lift: a manual swing door beside the automatic doors that replace it.
    before: 'door-swing',
    after: 'door-painted-auto',
    text: 'Older lifts usually need a new controller, drive and doors rather than a whole new lift. We repair what can be repaired and upgrade the rest in stages to keep downtime short.',
    items: [
      'Fault diagnosis and repair',
      'Controller and drive upgrades',
      'Automatic door conversion',
      'Car interior renewal',
    ],
  },
];

export const process = [
  {
    step: '01',
    title: 'Survey',
    text: 'We measure the shaft, check the power supply and note how the building is used.',
  },
  {
    step: '02',
    title: 'Design',
    text: 'You get a drawing, a specification and a fixed quotation.',
  },
  {
    step: '03',
    title: 'Manufacture',
    text: 'Car, doors and frames are fabricated while the shaft is prepared.',
  },
  {
    step: '04',
    title: 'Install',
    text: 'Rails, machine, car and doors go in, usually in three to five weeks.',
  },
  {
    step: '05',
    title: 'Test',
    text: 'Load, safety gear and rescue tests, then the inspectorate visit.',
  },
  {
    step: '06',
    title: 'Hand over',
    text: 'Training for your staff, documents, and the first service visit booked.',
  },
];

export const amcPlans = {
  demo: true,
  plans: [
    {
      id: 'essential',
      name: 'Essential',
      visits: 'Monthly visit',
      covers: ['Lubrication and cleaning', 'Safety checks', 'Breakdown call-outs in working hours'],
      excludes: 'Spare parts charged separately',
    },
    {
      id: 'comprehensive',
      name: 'Comprehensive',
      visits: 'Monthly visit',
      covers: ['Everything in Essential', 'Wear parts included', 'Breakdown call-outs every day'],
      excludes: 'Car interiors and civil work excluded',
    },
  ],
};
