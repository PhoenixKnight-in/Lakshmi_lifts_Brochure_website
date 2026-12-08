/*
  Service coverage. Town list follows the client's region (Coimbatore and western Tamil Nadu).
  Response notes and road distances are DEMO values to be confirmed by the client.
  lat/lng are approximate town centres, used only to place towns on the schematic map.
*/

export const locations = [
  {
    id: 'coimbatore',
    lat: 11.02,
    lng: 76.96,
    name: 'Coimbatore',
    note: 'Our office is in Chinniyampalayam. Same-day breakdown visits.',
    km: 0,
    demo: true,
  },
  {
    id: 'tiruppur',
    lat: 11.11,
    lng: 77.34,
    name: 'Tiruppur',
    note: 'Visited from Coimbatore within the day.',
    km: 50,
    demo: true,
  },
  {
    id: 'pollachi',
    lat: 10.66,
    lng: 77.01,
    name: 'Pollachi',
    note: 'Visited from Coimbatore within the day.',
    km: 40,
    demo: true,
  },
  {
    id: 'mettupalayam',
    lat: 11.3,
    lng: 76.94,
    name: 'Mettupalayam',
    note: 'Visited from Coimbatore within the day.',
    km: 37,
    demo: true,
  },
  {
    id: 'erode',
    lat: 11.34,
    lng: 77.72,
    name: 'Erode',
    note: 'Visited from Tiruppur within the day.',
    km: 100,
    demo: true,
  },
  {
    id: 'salem',
    lat: 11.66,
    lng: 78.15,
    name: 'Salem',
    note: 'Scheduled visits; breakdowns next working day.',
    km: 165,
    demo: true,
  },
  {
    id: 'karur',
    lat: 10.96,
    lng: 78.08,
    name: 'Karur',
    note: 'Scheduled visits; breakdowns next working day.',
    km: 130,
    demo: true,
  },
  {
    id: 'ooty',
    lat: 11.41,
    lng: 76.7,
    name: 'Ooty and Coonoor',
    note: 'Scheduled visits for hill-station buildings.',
    km: 85,
    demo: true,
  },
];
