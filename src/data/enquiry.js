/* Options shared by the contact and quote forms. */

export const requirements = [
  { id: 'passenger', label: 'Passenger lift' },
  { id: 'goods', label: 'Goods lift' },
  { id: 'stretcher', label: 'Stretcher lift' },
  { id: 'home', label: 'Home lift' },
  { id: 'hydraulic', label: 'Hydraulic lift' },
  { id: 'mrl', label: 'Machine-room-less lift' },
  { id: 'amc', label: 'Maintenance contract (AMC)' },
  { id: 'modernization', label: 'Modernization of an older lift' },
  { id: 'repair', label: 'Repair or breakdown' },
  { id: 'other', label: 'Something else' },
];

export const buildingTypes = [
  'Apartment block',
  'Independent house or villa',
  'Office or IT park',
  'Hospital or clinic',
  'Factory or warehouse',
  'Hotel',
  'Shop or mall',
  'School or college',
  'Other',
];

export const timelines = [
  { id: 'now', label: 'Within a month' },
  { id: 'soon', label: 'In one to three months' },
  { id: 'later', label: 'In three to six months' },
  { id: 'exploring', label: 'Just exploring' },
];

export const shaftStates = [
  { id: 'ready', label: 'Built and ready' },
  { id: 'planned', label: 'On the drawings, not built' },
  { id: 'none', label: 'No shaft yet' },
  { id: 'unsure', label: 'Not sure' },
];

export const contactPrefs = [
  { id: 'call', label: 'Phone call' },
  { id: 'whatsapp', label: 'WhatsApp' },
  { id: 'email', label: 'Email' },
];

export const requirementLabel = (id) => requirements.find((r) => r.id === id)?.label ?? id;
