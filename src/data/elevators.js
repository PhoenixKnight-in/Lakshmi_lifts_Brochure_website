/*
  Elevator types. Spec tables are DEMO values (typical sizes at 68 kg per person) for layout only:
  replace with the client's own engineering tables before launch.
*/

export const elevators = [
  {
    slug: 'passenger',
    gallery: ['passenger', 'cabin-wood', 'cop-modern', 'about-lobby'],
    designs: ['ss-hairline-car', 'wood-car', 'ss-hairline-door', 'cop-push'],
    code: '2A',
    name: 'Passenger lifts',
    short: 'Passenger',
    photo: 'passenger',
    summary:
      'For apartments, offices, hotels and shops: 6 to 20 people, geared or gearless drives.',
    intro:
      'A passenger lift is used every few minutes for twenty years. We size the car to the building’s peak hour, choose the drive for the shaft you have, and fit doors and finishes that stay quiet and true.',
    capacity: '6 to 20 people',
    speed: '0.7 to 1.5 m/s',
    drives: ['Gearless traction', 'Geared traction', 'Hydraulic'],
    uses: ['Apartment blocks', 'Offices and IT parks', 'Hotels', 'Retail and malls'],
    features: [
      {
        title: 'Levelling to within 5 mm',
        text: 'Variable-frequency drives stop the car flush with the landing, every floor.',
      },
      {
        title: 'Automatic rescue device',
        text: 'On a power cut the car moves to the nearest floor and opens its doors.',
      },
      {
        title: 'Infrared door curtain',
        text: 'A full-height light curtain reopens the doors before they touch anyone.',
      },
      {
        title: 'Energy-saving standby',
        text: 'Car lights and fan switch off when the lift has been idle.',
      },
    ],
    specs: {
      demo: true,
      columns: [
        'People',
        'Load (kg)',
        'Shaft W × D (mm)',
        'Car W × D (mm)',
        'Door W × H (mm)',
        'Speed (m/s)',
      ],
      rows: [
        [6, 408, '1700 × 1600', '1100 × 1000', '800 × 2000', '0.7 / 1.0'],
        [8, 544, '1800 × 1750', '1200 × 1100', '800 × 2000', '1.0'],
        [10, 680, '1900 × 1900', '1300 × 1250', '900 × 2000', '1.0'],
        [13, 884, '2100 × 2000', '1500 × 1350', '900 × 2100', '1.0 / 1.5'],
        [16, 1088, '2300 × 2150', '1600 × 1500', '1000 × 2100', '1.5'],
        [20, 1360, '2500 × 2300', '1800 × 1600', '1100 × 2100', '1.5'],
      ],
      drawing: { shaftW: 1800, shaftD: 1750, carW: 1200, carD: 1100, doorW: 800 },
    },
  },
  {
    slug: 'goods',
    gallery: ['goods', 'car-top', 'machine-room', 'installation'],
    designs: ['powder-car', 'four-panel-door', 'collapsible-gate', 'ctrl-cabinet'],
    code: '2B',
    name: 'Goods lifts',
    short: 'Goods',
    photo: 'goods',
    summary:
      'For factories, warehouses and textile units: 500 kg to 5 tonnes, sized to your pallets.',
    intro:
      'A goods lift is built around what it carries. Tell us the heaviest load, how it is moved in and out, and how often, and we design the car, floor plate and doors to suit.',
    capacity: '500 kg to 5,000 kg',
    speed: '0.25 to 0.5 m/s',
    drives: ['Geared traction', 'Hydraulic'],
    uses: [
      'Textile and garment units',
      'Warehouses',
      'Workshops and factories',
      'Restaurants and kitchens',
    ],
    features: [
      {
        title: 'Chequered steel floor',
        text: 'A floor plate rated for trolley and pallet-truck wheels, not just the static load.',
      },
      {
        title: 'Collapsible or shutter doors',
        text: 'Manual gates or motorised shutters, chosen for how the load is moved.',
      },
      {
        title: 'Overload cut-out',
        text: 'The lift will not start until the load is within its rating.',
      },
      {
        title: 'Heavy-duty guide rails',
        text: 'Rails and brackets sized for off-centre loading at the car door.',
      },
    ],
    specs: {
      demo: true,
      columns: ['Load (kg)', 'Car W × D (mm)', 'Shaft W × D (mm)', 'Door type'],
      rows: [
        [500, '1200 × 1500', '1800 × 1900', 'Collapsible gate'],
        [1000, '1500 × 2000', '2200 × 2400', 'Collapsible gate'],
        [2000, '2000 × 2500', '2700 × 2900', 'Motorised shutter'],
        [3000, '2200 × 3000', '2900 × 3400', 'Motorised shutter'],
        [5000, '2500 × 3500', '3200 × 3900', 'Motorised shutter'],
      ],
      drawing: { shaftW: 2200, shaftD: 2400, carW: 1500, carD: 2000, doorW: 1500 },
    },
  },
  {
    slug: 'stretcher',
    gallery: ['stretcher', 'cabin-glass', 'roller-guide', 'cop-classic'],
    designs: ['ss-hairline-car', 'ss-hairline-door', 'cop-push', 'ctrl-ard'],
    code: '2C',
    name: 'Stretcher lifts',
    short: 'Stretcher',
    photo: 'stretcher',
    summary:
      'For hospitals, clinics and nursing homes: a deep car that takes a stretcher and two staff.',
    intro:
      'A stretcher lift has to start gently, stop exactly and keep running through a power cut. We build deep cars with wide doors and smooth drives, and give hospitals a priority call for emergencies.',
    capacity: '15 to 26 people',
    speed: '0.7 to 1.0 m/s',
    drives: ['Gearless traction', 'Geared traction'],
    uses: ['Hospitals', 'Clinics and diagnostic centres', 'Nursing homes'],
    features: [
      {
        title: 'Deep car for a stretcher',
        text: 'Car depth of 2.4 m takes a stretcher with an attendant at each end.',
      },
      {
        title: 'Soft start and stop',
        text: 'Drive tuning keeps acceleration low for patients who cannot brace.',
      },
      {
        title: 'Hospital priority call',
        text: 'A key switch sends the car to a floor and holds it for staff.',
      },
      {
        title: 'Easy-clean car',
        text: 'Stainless walls and a seamless floor that stand up to hospital cleaning.',
      },
    ],
    specs: {
      demo: true,
      columns: ['People', 'Load (kg)', 'Shaft W × D (mm)', 'Car W × D (mm)', 'Door W × H (mm)'],
      rows: [
        [15, 1020, '1800 × 3000', '1000 × 2400', '900 × 2000'],
        [20, 1360, '2200 × 3000', '1300 × 2400', '1000 × 2000'],
        [26, 1768, '2600 × 3000', '1600 × 2400', '1200 × 2000'],
      ],
      drawing: { shaftW: 2200, shaftD: 3000, carW: 1300, carD: 2400, doorW: 1000 },
    },
  },
  {
    slug: 'home',
    gallery: ['home-glass', 'home-residence', 'glass-atrium', 'cabin-decorative'],
    designs: ['glass-car', 'decorative-car', 'full-glass-door', 'cop-touch'],
    code: '2D',
    name: 'Home lifts',
    short: 'Home',
    photo: 'home-glass',
    summary: 'For villas and duplexes: 3 to 6 people, single-phase power, a shallow pit.',
    intro:
      'A home lift has to fit a house that was not always planned for one. We work from your floor plan, keep the pit shallow and the machine out of sight, and run it on the single-phase supply most homes already have.',
    capacity: '3 to 6 people',
    speed: '0.3 to 0.5 m/s',
    drives: ['Machine-room-less (MRL)', 'Hydraulic', 'Belt drive'],
    uses: ['Independent houses', 'Villas and duplexes', 'Older parents at home'],
    features: [
      {
        title: 'Single-phase supply',
        text: 'Runs on a normal household connection, no three-phase upgrade needed.',
      },
      { title: 'Shallow pit', text: 'Pit depth from 150 mm, so it can go into an existing house.' },
      {
        title: 'No machine room',
        text: 'The drive sits in the shaft, so there is nothing to build on the roof.',
      },
      {
        title: 'Glass or steel car',
        text: 'A glass shaft and car for a stairwell, or steel to match the interiors.',
      },
    ],
    specs: {
      demo: true,
      columns: ['People', 'Load (kg)', 'Shaft W × D (mm)', 'Car W × D (mm)', 'Pit (mm)'],
      rows: [
        [3, 204, '1100 × 1100', '800 × 800', '150'],
        [4, 272, '1250 × 1250', '900 × 950', '150'],
        [6, 408, '1500 × 1500', '1100 × 1000', '300'],
      ],
      drawing: { shaftW: 1250, shaftD: 1250, carW: 900, carD: 950, doorW: 700 },
    },
  },
];

/** What each drive is and when we use it. Shown on every elevator page that offers the drive. */
export const driveInfo = {
  'Gearless traction':
    'A permanent-magnet motor turns the sheave directly. Quiet, efficient and smooth at higher speeds; the usual choice for taller buildings.',
  'Geared traction':
    'A motor drives the sheave through a gearbox. Lower purchase cost and simple to service; suited to mid-rise buildings and heavy loads.',
  Hydraulic:
    'An oil-filled cylinder pushes the car up. No load on the roof, and the pump can sit beside the shaft; best for low rises and heavy goods.',
  'Machine-room-less (MRL)':
    'A compact gearless machine sits at the top of the shaft, so nothing has to be built on the roof.',
  'Belt drive':
    'Coated steel belts replace ropes for a quieter ride and a smaller machine; common in home lifts.',
};

export const elevatorBySlug = (slug) => elevators.find((e) => e.slug === slug);
