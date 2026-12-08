/*
  Journal articles. Written as DEMO editorial content for layout: the client should review,
  edit or replace each one before launch. Body is an array of blocks: p, h2, ul.
*/

export const postCategories = ['Home lifts', 'Buying a lift', 'Maintenance', 'Modernization'];

export const posts = [
  {
    slug: 'mrl-or-hydraulic-home-lift',
    title: 'Machine-room-less or hydraulic: choosing a home lift',
    category: 'Home lifts',
    date: '2026-11-18',
    photo: 'home-residence',
    excerpt:
      'Both fit an existing house. The difference is in the pit, the power supply and how the lift feels to ride.',
    demo: true,
    body: [
      {
        type: 'p',
        text: 'Most families who ask us for a home lift have the same three questions: will it fit, will it run on our supply, and what will it feel like to use every day. The drive you choose answers most of them.',
      },
      { type: 'h2', text: 'How a machine-room-less lift works' },
      {
        type: 'p',
        text: 'A machine-room-less (MRL) lift puts a compact gearless motor at the top of the shaft. The car hangs on steel ropes or belts and is balanced by a counterweight, so the motor only lifts the difference.',
      },
      {
        type: 'ul',
        items: [
          'Runs on a single-phase household supply',
          'No room needed on the roof',
          'Smooth, quiet ride at about 0.5 m/s',
        ],
      },
      { type: 'h2', text: 'How a hydraulic lift works' },
      {
        type: 'p',
        text: 'A hydraulic lift pushes the car up with an oil-filled cylinder and lowers it by releasing the oil. The pump sits in a small cabinet that can be up to a few metres from the shaft.',
      },
      {
        type: 'ul',
        items: [
          'Very shallow pit, from 150 mm',
          'No load on the top of the shaft',
          'Slightly slower, suited to two or three stops',
        ],
      },
      { type: 'h2', text: 'Which one we usually recommend' },
      {
        type: 'p',
        text: 'For houses of up to three floors where the shaft has to sit on an existing slab, hydraulic is often simpler. For four floors or more, or where a quieter ride matters, MRL is usually the better choice. The site survey settles it.',
      },
    ],
  },
  {
    slug: 'what-an-amc-covers',
    title: 'What an annual maintenance contract covers',
    category: 'Maintenance',
    date: '2026-10-30',
    photo: 'machine-room',
    excerpt:
      'Monthly visits, safety checks and breakdown calls, and what is usually left out of the contract.',
    demo: true,
    body: [
      {
        type: 'p',
        text: 'A lift is a machine with brakes, ropes and safety gear that wear with use. A maintenance contract is how those parts get checked before they fail, rather than after.',
      },
      { type: 'h2', text: 'On every visit' },
      {
        type: 'ul',
        items: [
          'Clean and lubricate rails, door tracks and the machine',
          'Test door safety edges and the light curtain',
          'Check brake wear and rope condition',
          'Record what was done in the logbook',
        ],
      },
      { type: 'h2', text: 'Breakdown calls' },
      {
        type: 'p',
        text: 'Contracts include call-outs when the lift stops. The difference between plans is usually the hours covered and whether replacement parts are included.',
      },
      { type: 'h2', text: 'What is usually extra' },
      {
        type: 'p',
        text: 'Car interiors, damage from misuse, civil work in the shaft and major parts such as a new machine are normally quoted separately. Ask for the exclusions in writing before you sign.',
      },
    ],
  },
  {
    slug: 'signs-your-lift-needs-modernization',
    title: 'Five signs an older lift is ready for modernization',
    category: 'Modernization',
    date: '2026-10-12',
    photo: 'modernize-before',
    excerpt:
      'Uneven stops, slow doors and hard-to-find parts usually mean it is time to upgrade, not replace.',
    demo: true,
    body: [
      {
        type: 'p',
        text: 'Many lifts in Coimbatore were installed in the 1990s and early 2000s. Their shafts and rails are often sound, but the controllers and doors have reached the end of their life.',
      },
      { type: 'h2', text: 'The signs' },
      {
        type: 'ul',
        items: [
          'The car stops above or below the floor',
          'Doors are slow, noisy or reopen for no reason',
          'Breakdowns are getting more frequent',
          'Spare parts take weeks to arrive',
          'The lift has no rescue device for power cuts',
        ],
      },
      { type: 'h2', text: 'What modernization involves' },
      {
        type: 'p',
        text: 'Typically a new controller and variable-frequency drive, automatic doors, new operating panels and an automatic rescue device. The shaft, rails and often the car frame stay.',
      },
      {
        type: 'p',
        text: 'Work is done in stages so the lift is out of service for days rather than weeks.',
      },
    ],
  },
  {
    slug: 'planning-a-lift-shaft',
    title: 'Planning a lift shaft in a new building',
    category: 'Buying a lift',
    date: '2026-09-24',
    photo: 'installation',
    excerpt:
      'The four sizes your architect needs early: shaft width and depth, pit depth and headroom.',
    demo: true,
    body: [
      {
        type: 'p',
        text: 'The most expensive lift problems are the ones built into the concrete. Agreeing the shaft sizes before the structure is drawn avoids them.',
      },
      { type: 'h2', text: 'The four numbers' },
      {
        type: 'ul',
        items: [
          'Shaft width and depth, from the car size you need',
          'Pit depth below the lowest floor',
          'Headroom above the top floor',
          'Machine room or MRL space',
        ],
      },
      { type: 'h2', text: 'When to involve us' },
      {
        type: 'p',
        text: 'At the concept stage. We send a layout drawing with shaft, pit and headroom sizes for the car you choose, free of charge, so the structural design can include them.',
      },
    ],
  },
];

export const postBySlug = (slug) => posts.find((p) => p.slug === slug);
