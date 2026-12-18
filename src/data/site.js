// Vespera: the venue's facts in one place. Sample venue; replace with the client's details before launch.
export const site = {
  name: 'Vespera',
  street: 'Perry Street',
  district: 'West Village, New York',
  phone: '(212) 555-0173', // 555-01xx numbers are reserved for fiction
  phoneHref: 'tel:+12125550173',
  mapQuery: 'Perry St and Bleecker St, New York, NY',
};

export const hours = [
  { days: 'Tuesday to Thursday', time: '5 pm to 11 pm' },
  { days: 'Friday and Saturday', time: '5 pm to 12 am' },
  { days: 'Sunday', time: '5 pm to 10 pm' },
  { days: 'Monday', time: 'Closed' },
];

export const directionsUrl = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(site.mapQuery);

// Unsplash stand-in photographs (Unsplash License). The client should supply their own.
const u = (id) => `https://images.unsplash.com/photo-${id}`;
export const photos = {
  room: u('1778694277039-5cbf0b9a1fcf'),
  longTable: u('1536392706976-e486e2ba97af'),
  candlePlates: u('1772479020020-9bd8d2f577d0'),
  darkBar: u('1768949005507-8c0f571285f4'),
  cocktail: u('1620142051956-9516abaee760'),
  plates: u('1580929753530-ef52238116c5'),
  bottles: u('1752659012040-fd07ce7715ed'),
  street: u('1609733362280-d71c9b5503b7'),
  fire: u('1706011465964-7a226eea129a'),
  pastaHands: u('1734356959885-54fe2e99c1cd'),
  pastaNests: u('1771360873707-f435ef9732ea'),
  fishGrill: u('1556814901-18c866c057da'),
  chef: u('1577219491135-ce391730fb2c'),
  steak: u('1588168333986-5078d3ae3976'),
  cake: u('1516054237859-4e834cda4ac9'),
  bar: u('1514933651103-005eec06c04b'),
  table: u('1562050344-f7ad946cee35'),
  toast: u('1611765083444-a3ce30f1c885'),
  negroni: u('1764712999736-761be7a71c43'),
  wine: u('1553361371-9b22f78e8b1d'),
};

/** srcset helper: square-cropped or free-ratio Unsplash sources. */
export const src = (base, w, h) => `${base}?w=${w}${h ? `&h=${h}` : ''}&fit=crop&q=72&auto=format`;
export const srcset = (base, widths, ratio) =>
  widths.map((w) => `${src(base, w, ratio ? Math.round(w * ratio) : 0)} ${w}w`).join(', ');
