/*
  Credited photographs: two Wikimedia Commons photographs on the home page, the ones the site used
  before the brochure change, restored at the user's request (2026-12-09). Their licences
  (CC BY 2.0, CC BY-SA 3.0) require attribution, so `<PhotoCredit>` prints the title, author and
  licence, with links, under each one. There is still no credits page.

  Kept apart from photo-sources.js (which lists them too) so the home page loads only these two
  records, not the whole list.
*/
const commons = { source: 'Wikimedia Commons', credit: true };

export const photoCredits = [
  {
    slot: 'installation',
    ...commons,
    title: 'Passenger elevator installation in the east cavern',
    author: 'MTA Capital Construction Mega Projects',
    url: 'https://commons.wikimedia.org/wiki/File:Passenger_elevator_installation_in_the_east_cavern._(CM007,_01-02-2019)_(44783568270).jpg',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
    width: 1920,
    height: 1440,
  },
  {
    slot: 'car-top',
    ...commons,
    title: 'Elevator car sling ropes',
    author: 'Harrihealey02',
    url: 'https://commons.wikimedia.org/wiki/File:Elevator_car_sling_ropes.JPG',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    width: 1920,
    height: 1440,
  },
];
