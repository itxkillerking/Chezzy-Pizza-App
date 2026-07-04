// Pizza categories and manual category mapping
// We assign each pizza to a category by its ID since the API doesn't include one

export const categories = [
  { id: 'all', label: 'All' },
  { id: 'classic', label: 'Classic' },
  { id: 'chicken', label: 'Chicken' },
  { id: 'vegetarian', label: 'Vegetarian' },
  { id: 'seafood', label: 'Seafood' },
  { id: 'special', label: 'Special' },
];

// Map each pizza ID to a category
const categoryMap = {
  1: 'classic',      // Margherita
  2: 'special',      // Capricciosa
  3: 'classic',      // Romana
  4: 'special',      // Prosciutto e Rucola
  5: 'special',      // Diavola
  6: 'vegetarian',   // Vegetale
  7: 'classic',      // Napoli
  8: 'seafood',      // Siciliana (anchovies)
  9: 'classic',      // Pepperoni
  10: 'special',     // Hawaiian
  11: 'vegetarian',  // Spinach and Mushroom
  12: 'special',     // Mediterranean
  13: 'special',     // Greek
  14: 'special',     // Abruzzese
  15: 'chicken',     // Pesto Chicken
  16: 'vegetarian',  // Eggplant Parmesan
  17: 'vegetarian',  // Roasted Veggie
  18: 'vegetarian',  // Tofu and Mushroom
};

// Get category for a pizza by its ID
export function getCategoryForPizza(pizzaId) {
  return categoryMap[pizzaId] || 'special';
}
