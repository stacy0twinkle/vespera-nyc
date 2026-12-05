// Default Vespera menu. Used when PUBLIC_MENU_CSV_URL is not set
// (or when the Google Sheet cannot be loaded).
//
// Fields: category, name, description, price (number, USD), tags ('V' vegetarian, 'GF' gluten-free),
//         special (Tonight's Special badge), soldOut (muted, "Sold Out" badge).

export const categories = [
  'Starters',
  'Handmade Pasta',
  'Wood-Fired Mains',
  'Sides',
  'Desserts',
  'Wine & Aperitifs',
];

export const menu = [
  // Starters
  { category: 'Starters', name: 'Burrata & Heirloom Tomatoes', description: 'Blistered cherry tomatoes, basil oil, flaky salt, grilled sourdough.', price: 19, tags: ['V'] },
  { category: 'Starters', name: 'Charred Octopus', description: 'Shaved fennel, Castelvetrano olives, smoked paprika oil, Meyer lemon.', price: 24, tags: ['GF'] },
  { category: 'Starters', name: 'Hamachi Crudo', description: 'Blood orange, Calabrian chili, fennel pollen, cold-pressed olive oil.', price: 21, tags: ['GF'], special: true },
  { category: 'Starters', name: 'Wood-Roasted Bone Marrow', description: 'Parsley & caper gremolata, sea salt, charred country bread.', price: 22, tags: [] },
  { category: 'Starters', name: 'Whipped Feta & Ember Peppers', description: 'Hot honey, toasted sesame, warm flatbread from the oven.', price: 17, tags: ['V'] },

  // Handmade Pasta
  { category: 'Handmade Pasta', name: 'Cacio e Pepe Tonnarelli', description: 'Pecorino Romano, toasted Tellicherry pepper, a little pasta water.', price: 26, tags: ['V'] },
  { category: 'Handmade Pasta', name: 'Lamb Ragù Pappardelle', description: 'Slow-braised lamb shoulder, rosemary, San Marzano, aged pecorino.', price: 32, tags: [] },
  { category: 'Handmade Pasta', name: 'Squid Ink Linguine', description: 'Wild prawns, garlic, Calabrian chili, bottarga breadcrumbs.', price: 34, tags: [] },
  { category: 'Handmade Pasta', name: 'Ricotta Agnolotti', description: 'Brown butter, crisp sage, toasted hazelnuts, Parmigiano Reggiano.', price: 29, tags: ['V'] },
  { category: 'Handmade Pasta', name: 'Wild Mushroom Tagliatelle', description: 'Maitake & chanterelle, thyme, egg yolk, shaved parmigiano.', price: 30, tags: ['V'], soldOut: true },

  // Wood-Fired Mains
  { category: 'Wood-Fired Mains', name: 'Whole Branzino', description: 'Grilled over oak, salsa verde, charred lemon, wild greens.', price: 42, tags: ['GF'] },
  { category: 'Wood-Fired Mains', name: 'Lamb Chops Scottadito', description: 'Mint & pistachio pesto, smoked yogurt, ember-roasted shallots.', price: 46, tags: ['GF'], special: true },
  { category: 'Wood-Fired Mains', name: 'Half Chicken al Mattone', description: 'Brick-pressed, Aleppo pepper, garlic confit, pan jus.', price: 36, tags: ['GF'] },
  { category: 'Wood-Fired Mains', name: 'Dry-Aged Ribeye for Two', description: '40-day dry-aged, bone-in, rosemary salt, bone marrow butter.', price: 118, tags: ['GF'] },
  { category: 'Wood-Fired Mains', name: 'Roasted Cauliflower Steak', description: 'Tahini, golden raisins, pine nuts, chermoula.', price: 28, tags: ['V', 'GF'] },

  // Sides
  { category: 'Sides', name: 'Crispy Smashed Potatoes', description: 'Rosemary, garlic aioli, Parmigiano.', price: 11, tags: ['V', 'GF'] },
  { category: 'Sides', name: 'Ember-Roasted Carrots', description: 'Labneh, dukkah, orange blossom honey.', price: 12, tags: ['V', 'GF'] },
  { category: 'Sides', name: 'Charred Broccolini', description: 'Anchovy breadcrumbs, chili, lemon zest.', price: 13, tags: [] },

  // Desserts
  { category: 'Desserts', name: 'Olive Oil Cake', description: 'Citrus glaze, crème fraîche, candied orange peel.', price: 14, tags: ['V'] },
  { category: 'Desserts', name: 'Dark Chocolate Budino', description: 'Salted caramel, cocoa nib crumble, whipped mascarpone.', price: 13, tags: ['V', 'GF'] },
  { category: 'Desserts', name: 'Burnt Honey Panna Cotta', description: 'Roasted figs, thyme, pistachio.', price: 13, tags: ['V', 'GF'], soldOut: true },

  // Wine & Aperitifs
  { category: 'Wine & Aperitifs', name: 'Vespera Spritz', description: 'Select aperitivo, Lambrusco, blood orange, soda.', price: 16, tags: [] },
  { category: 'Wine & Aperitifs', name: 'Negroni Bianco', description: 'Gin, Cocchi Americano, Suze, grapefruit twist.', price: 17, tags: [] },
  { category: 'Wine & Aperitifs', name: 'Etna Rosso, Sicily 2021', description: 'Nerello Mascalese — volcanic, red cherry, smoke. By the glass.', price: 19, tags: [] },
  { category: 'Wine & Aperitifs', name: 'Assyrtiko, Santorini 2023', description: 'Saline, bright lemon, crushed stone. By the glass.', price: 18, tags: [] },
];
