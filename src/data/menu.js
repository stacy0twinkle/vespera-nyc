// Vespera menu: the single source of truth for the Menu section (rendered at build time).
//
// Fields: category, name, description, price (number, USD), tags ('V' vegetarian, 'GF' gluten-free).

export const categories = [
  'Starters',
  'Handmade pasta',
  'Wood-fired mains',
  'Sides',
  'Desserts',
  'Wine and aperitifs',
];

export const menu = [
  // Starters
  { category: 'Starters', name: 'Panelle', description: 'Chickpea fritters, lemon and salt. The way they are sold in Palermo.', price: 9, tags: ['V', 'GF'] },
  { category: 'Starters', name: 'Caponata', description: 'Eggplant, celery, capers and raisins in sweet and sour sauce. Served at room temperature.', price: 12, tags: ['V', 'GF'] },
  { category: 'Starters', name: 'Burrata', description: 'With tomatoes roasted in the oven, basil and grilled bread.', price: 18, tags: ['V'] },
  { category: 'Starters', name: 'Sarde a beccafico', description: 'Sardines rolled around breadcrumbs, pine nuts and currants, baked with bay leaves.', price: 17, tags: [] },
  { category: 'Starters', name: 'Arancine', description: 'Two rice balls, one with beef ragù and peas, one with ham and caciocavallo.', price: 14, tags: [] },

  // Handmade pasta
  { category: 'Handmade pasta', name: 'Spaghetti al pomodoro', description: 'San Marzano tomatoes, basil and good olive oil. Nothing else.', price: 22, tags: ['V'] },
  { category: 'Handmade pasta', name: 'Pasta con le sarde', description: 'Bucatini, fresh sardines, wild fennel, saffron and toasted breadcrumbs.', price: 28, tags: [] },
  { category: 'Handmade pasta', name: 'Busiate al pesto trapanese', description: 'Twisted pasta from Trapani with almonds, raw tomato, basil and garlic.', price: 25, tags: ['V'] },
  { category: 'Handmade pasta', name: 'Pasta alla Norma', description: 'Rigatoni, fried eggplant, tomato and salted ricotta.', price: 24, tags: ['V'] },

  // Wood-fired mains
  { category: 'Wood-fired mains', name: 'Swordfish', description: 'A thick steak from the grill with salmoriglio, lemon, oregano and olive oil.', price: 38, tags: ['GF'] },
  { category: 'Wood-fired mains', name: 'Half chicken', description: 'Roasted in the oven over potatoes, with lemon and oregano.', price: 34, tags: ['GF'] },
  { category: 'Wood-fired mains', name: 'Pork and fennel sausage', description: 'Made for us in Brooklyn, with grapes roasted alongside and bread.', price: 29, tags: [] },
  { category: 'Wood-fired mains', name: 'Lamb shoulder for two', description: 'Cooked overnight in the oven as it cools. Potatoes and rosemary.', price: 86, tags: ['GF'] },

  // Sides
  { category: 'Sides', name: 'Oven potatoes', description: 'Oregano, sea salt.', price: 10, tags: ['V', 'GF'] },
  { category: 'Sides', name: 'Escarole', description: 'Charred, with garlic and chili.', price: 11, tags: ['V', 'GF'] },
  { category: 'Sides', name: 'Fennel and orange', description: 'Raw fennel, blood orange, black olives.', price: 12, tags: ['V', 'GF'] },

  // Desserts
  { category: 'Desserts', name: 'Cannoli', description: 'Two, filled when you order them with sheep\u2019s milk ricotta.', price: 12, tags: ['V'] },
  { category: 'Desserts', name: 'Chocolate torta', description: 'Dark chocolate, a little sea salt, whipped cream.', price: 13, tags: ['V', 'GF'] },
  { category: 'Desserts', name: 'Almond granita', description: 'With a warm brioche to dip, as they eat it for breakfast in Sicily.', price: 11, tags: ['V'] },

  // Wine and aperitifs
  { category: 'Wine and aperitifs', name: 'Aperitivo Vespera', description: 'Dry vermouth, Sicilian amaro and a lemon twist.', price: 15, tags: [] },
  { category: 'Wine and aperitifs', name: 'Grillo, Marsala 2023', description: 'White, salty and fresh. By the glass.', price: 15, tags: [] },
  { category: 'Wine and aperitifs', name: 'Frappato, Vittoria 2023', description: 'Light red, served a little cool. By the glass.', price: 16, tags: [] },
  { category: 'Wine and aperitifs', name: 'Nerello Mascalese, Etna 2021', description: 'Red from the slopes of the volcano. By the glass.', price: 19, tags: [] },
  { category: 'Wine and aperitifs', name: 'Marsala Vergine', description: 'Dry and served cool, before dinner or after it. By the glass.', price: 14, tags: [] },
];
