/*
  The six product types, in the order the client listed them (change document, 2026-12-08).
  Spec tables and the specification summaries are DEMO values (typical sizes at 68 kg per person)
  for layout only: replace with the client's own engineering data before launch.
  `photo` and `gallery` are photo slots (src/assets/photos/<slot>.jpg), all from the client's
  brochure: the product picture first, then a car finish, a door and a panel or machine.
*/

export const elevators = [
  {
    slug: 'home',
    code: '2A',
    name: 'Home lifts',
    short: 'Home',
    photo: 'home',
    gallery: ['home', 'home-lift-hall', 'door-glass', 'cabin-mirror'],
    summary: 'For villas and duplexes: 3 to 6 people, single-phase power, a shallow pit.',
    intro:
      'A home lift has to fit a house that was not always planned for one. We work from your floor plan, keep the pit shallow and the machine out of sight, and run it on the single-phase supply most homes already have.',
    capacity: '3 to 6 people',
    speed: '0.3 to 0.5 m/s',
    drives: ['Machine-room-less (MRL)', 'Hydraulic', 'Belt drive'],
    uses: ['Independent houses', 'Villas and duplexes', 'Older parents at home'],
    summarySpecs: {
      demo: true,
      rows: [
        ['Usage', 'Independent houses, villas and duplexes'],
        ['Material', 'Stainless steel or glass car'],
        ['Drive type', 'Machine-room-less, hydraulic or belt drive'],
        ['Power supply', 'Single phase'],
        ['Safety devices', 'Automatic rescue device, door sensor, overload cut-out'],
        ['Capacity', '3 to 6 people'],
        ['Speed', '0.3 to 0.5 m/s'],
      ],
    },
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
  {
    slug: 'passenger',
    code: '2B',
    name: 'Passenger lifts',
    short: 'Passenger',
    photo: 'passenger',
    gallery: ['passenger', 'cabin-hairline', 'door-steel-centre', 'cop-range'],
    summary:
      'For apartments, hostels, schools and offices: 6 to 20 people, geared or gearless drives.',
    intro:
      'A passenger lift is used every few minutes for twenty years. We size the car to the building’s peak hour, choose the drive for the shaft you have, and fit doors and finishes that stay quiet and true.',
    capacity: '6 to 20 people',
    speed: '0.7 to 1.5 m/s',
    drives: ['Gearless traction', 'Geared traction', 'Hydraulic'],
    uses: ['Apartment blocks', 'Hostels and guest houses', 'Schools and colleges', 'Offices'],
    summarySpecs: {
      demo: true,
      rows: [
        ['Usage', 'Apartments, hostels, schools and offices'],
        ['Material', 'Stainless steel car, hairline or mirror finish'],
        ['Drive type', 'Gearless or geared traction, AC variable frequency'],
        ['Power supply', 'Three phase'],
        ['Safety devices', 'Automatic rescue device, infrared door curtain, overload cut-out'],
        ['Capacity', '6 to 20 people'],
        ['Speed', '0.7 to 1.5 m/s'],
      ],
    },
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
    slug: 'hospital',
    code: '2C',
    name: 'Hospital lifts',
    short: 'Hospital',
    photo: 'hospital',
    gallery: ['hospital', 'cabin-painted', 'door-painted-auto', 'cop-buttons'],
    summary:
      'For hospitals, clinics and nursing homes: a deep car that takes a stretcher and two staff.',
    intro:
      'A hospital lift has to start gently, stop exactly and keep running through a power cut. We build deep cars with wide doors and smooth drives, and give hospitals a priority call for emergencies.',
    capacity: '15 to 26 people',
    speed: '0.7 to 1.0 m/s',
    drives: ['Gearless traction', 'Geared traction'],
    uses: ['Hospitals', 'Clinics and diagnostic centres', 'Nursing homes'],
    summarySpecs: {
      demo: true,
      rows: [
        ['Usage', 'Hospitals, clinics and nursing homes; stretcher and bed transfer'],
        ['Material', 'Stainless steel car with a seamless floor'],
        ['Drive type', 'Gearless or geared traction, AC variable frequency'],
        ['Power supply', 'Three phase'],
        ['Safety devices', 'Automatic rescue device, priority key switch, door curtain'],
        ['Capacity', '15 to 26 people'],
        ['Speed', '0.7 to 1.0 m/s'],
      ],
    },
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
    slug: 'hydraulic',
    code: '2D',
    name: 'Hydraulic lifts',
    short: 'Hydraulic',
    photo: 'hydraulic',
    gallery: ['hydraulic', 'cabin-gold', 'door-telescopic', 'controller'],
    summary:
      'For low-rise buildings and heavy loads: up to six floors, no machine room on the roof.',
    intro:
      'A hydraulic lift is pushed up by an oil-filled cylinder, so the building carries no load at the top of the shaft. It suits low-rise buildings, glass shafts and heavy goods, with the pump unit placed beside the shaft.',
    capacity: '4 to 13 people, or goods up to 3,000 kg',
    speed: '0.3 to 0.6 m/s',
    drives: ['Hydraulic'],
    uses: [
      'Villas and low-rise apartments',
      'Showrooms and glass shafts',
      'Warehouses with heavy loads',
      'Buildings with no roof space',
    ],
    summarySpecs: {
      demo: true,
      rows: [
        ['Usage', 'Low-rise buildings, showrooms and heavy goods'],
        ['Material', 'Stainless steel or glass car'],
        ['Drive type', 'Hydraulic cylinder with a pump unit beside the shaft'],
        ['Power supply', 'Three phase, or single phase for small cars'],
        ['Safety devices', 'Rupture valve, emergency lowering, overload cut-out'],
        ['Capacity', '4 to 13 people, or goods up to 3,000 kg'],
        ['Speed', '0.3 to 0.6 m/s'],
      ],
    },
    features: [
      {
        title: 'No machine room on top',
        text: 'The pump unit sits beside the shaft, so nothing has to be built on the roof.',
      },
      {
        title: 'Emergency lowering',
        text: 'In a power cut the car lowers gently to the floor below and opens its doors.',
      },
      {
        title: 'Rupture valve',
        text: 'A valve on the cylinder holds the car still if a pipe is ever damaged.',
      },
      {
        title: 'Smooth, quiet ride',
        text: 'Soft start and stop from the valve block, with the pump away from living areas.',
      },
    ],
    specs: {
      demo: true,
      columns: ['People', 'Load (kg)', 'Shaft W × D (mm)', 'Car W × D (mm)', 'Pit (mm)'],
      rows: [
        [4, 272, '1400 × 1400', '1000 × 1000', '300'],
        [6, 408, '1600 × 1600', '1100 × 1200', '400'],
        [8, 544, '1800 × 1750', '1200 × 1300', '1200'],
        [13, 884, '2100 × 2000', '1500 × 1400', '1200'],
      ],
      drawing: { shaftW: 1600, shaftD: 1600, carW: 1100, carD: 1200, doorW: 800 },
    },
  },
  {
    slug: 'goods',
    code: '2E',
    name: 'Goods lifts',
    short: 'Goods',
    photo: 'goods',
    gallery: ['goods', 'door-imperforate', 'door-swing', 'machine-geared'],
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
    summarySpecs: {
      demo: true,
      rows: [
        ['Usage', 'Factories, warehouses, textile units and kitchens'],
        ['Material', 'Mild steel car with a chequered steel floor'],
        ['Drive type', 'Geared traction or hydraulic, AC'],
        ['Power supply', 'Three phase'],
        ['Safety devices', 'Overload cut-out, door interlocks, safety gear'],
        ['Capacity', '500 kg to 5,000 kg'],
        ['Speed', '0.25 to 0.5 m/s'],
      ],
    },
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
    slug: 'commercial',
    code: '2F',
    name: 'Commercial lifts',
    short: 'Commercial',
    photo: 'commercial',
    gallery: ['commercial', 'cabin-decorative', 'cabin-wooden', 'machine-gearless'],
    summary:
      'For malls, hotels, IT parks and office towers: 8 to 20 people, fast doors, heavy daily use.',
    intro:
      'A commercial building moves crowds at fixed times: the morning rush, lunch, closing. We plan the number of cars, their size and speed from the building’s traffic, and finish them to suit the lobby.',
    capacity: '8 to 20 people',
    speed: '1.0 to 1.75 m/s',
    drives: ['Gearless traction', 'Machine-room-less (MRL)'],
    uses: ['Shopping malls', 'Hotels', 'IT parks and office towers', 'Showrooms'],
    summarySpecs: {
      demo: true,
      rows: [
        ['Usage', 'Malls, hotels, IT parks and office towers'],
        ['Material', 'Stainless steel car with decorative panels'],
        ['Drive type', 'Gearless traction or machine-room-less, AC variable frequency'],
        ['Power supply', 'Three phase'],
        ['Safety devices', 'Automatic rescue device, fire mode, infrared door curtain'],
        ['Capacity', '8 to 20 people'],
        ['Speed', '1.0 to 1.75 m/s'],
      ],
    },
    features: [
      {
        title: 'Group control',
        text: 'Two or more cars share calls, so the nearest car answers and waits stay short.',
      },
      {
        title: 'Fast door cycles',
        text: 'Wide centre-opening doors that open and close quickly at busy landings.',
      },
      {
        title: 'Fire and attendant modes',
        text: 'The car returns to the ground floor on a fire signal and can be run by staff.',
      },
      {
        title: 'Lobby-grade finishes',
        text: 'Decorative panels, mirror and wood finishes chosen to match the building.',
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
        [8, 544, '1900 × 1800', '1300 × 1100', '900 × 2100', '1.0'],
        [10, 680, '2000 × 1900', '1400 × 1200', '900 × 2100', '1.0 / 1.5'],
        [13, 884, '2200 × 2000', '1600 × 1350', '1000 × 2100', '1.5'],
        [16, 1088, '2400 × 2200', '1800 × 1450', '1100 × 2100', '1.5 / 1.75'],
        [20, 1360, '2600 × 2300', '2000 × 1500', '1100 × 2100', '1.75'],
      ],
      drawing: { shaftW: 2200, shaftD: 2000, carW: 1600, carD: 1350, doorW: 1000 },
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
