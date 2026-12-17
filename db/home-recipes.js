// Gaby's own recipes. Unlike seed-data.js (which only fills an empty database),
// each of these is added ONCE to any database, even one that already has recipes.

const ing = (amount, unit, item) => ({ amount, unit, item });

module.exports = [
  {
    title: 'Chicago Italian Beef', cuisine: 'Chicago', country: 'United States', emoji: '🥪',
    time: 200, servings: 6, difficulty: 'Easy', tags: ['sandwich', 'slow-cooked', 'hometown'],
    story: 'A Chicagoland classic: thin-sliced beef in a garlicky jus, piled on a roll with giardiniera. This stamp is for Hinsdale, my home base.',
    ingredients: [
      ing(3, 'lb', 'beef chuck roast'), ing(3, 'cup', 'beef broth'), ing(5, 'clove', 'garlic'),
      ing(2, 'tsp', 'dried oregano'), ing(1, 'tsp', 'dried basil'), ing(0.5, 'tsp', 'chili flakes'),
      ing(1, 'tsp', 'black pepper'), ing(6, '', 'french rolls'), ing(1, 'cup', 'giardiniera'),
    ],
    steps: [
      'Season the beef with the pepper and some salt, then brown it in an oiled pot for 10 minutes, turning once.',
      'Add the broth, garlic, oregano, basil and chili flakes. Cover and simmer on low for 3 hours until very tender.',
      'Lift out the beef, slice or shred it, and return it to the jus for 5 minutes.',
      'Pile the beef onto the rolls, spoon over some jus and top with giardiniera.',
    ],
    nutrition: { calories: 640, protein: 48, carbs: 42, fat: 30 },
    flavor: { sweet: 1, salty: 7, sour: 4, spicy: 4, umami: 8, bitter: 1 },
  },
  {
    title: 'Chorizo Fried Rice', cuisine: 'Mexican-Chinese', country: 'Mexico', emoji: '🥢',
    time: 25, servings: 4, difficulty: 'Easy', tags: ['fusion', 'rice', 'weeknight'],
    story: 'My mom is Mexican and my dad is Chinese, so this one is both sides of me in one pan: fresh chorizo, soy sauce, lime and a hot wok.',
    ingredients: [
      ing(4, 'cup', 'cooked rice'), ing(8, 'oz', 'fresh mexican chorizo'), ing(3, '', 'eggs'),
      ing(1, 'cup', 'corn'), ing(3, 'clove', 'garlic'), ing(1, 'tbsp', 'ginger'), ing(4, '', 'scallions'),
      ing(2, 'tbsp', 'soy sauce'), ing(1, 'tsp', 'sesame oil'), ing(1, '', 'lime'), ing(0.25, 'cup', 'cilantro'),
    ],
    steps: [
      'Scramble the eggs in a hot oiled wok for 1 minute, then set them aside.',
      'Cook the chorizo for 7 minutes, breaking it up, until cooked through and crisp at the edges.',
      'Add the garlic, ginger, corn and half the scallions and stir-fry for 2 minutes.',
      'Add cold cooked rice and the soy sauce and stir-fry on high heat for 4 minutes.',
      'Fold in the eggs and sesame oil. Finish with lime, cilantro and the rest of the scallions.',
    ],
    nutrition: { calories: 540, protein: 23, carbs: 56, fat: 25 },
    flavor: { sweet: 2, salty: 7, sour: 4, spicy: 5, umami: 8, bitter: 1 },
  },
];
