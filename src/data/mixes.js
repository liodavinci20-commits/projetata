// Nos mélanges / paniers de fruits — assortiments prêts à commander.
// Chaque panier peut être ajouté au panier comme un produit unique.
export const mixes = [
  {
    id: 'mix-tropical',
    name: 'Panier Tropical',
    price: 6000,
    unit: 'le panier',
    icon: 'Sparkles',
    color: '#fff3e0',
    description:
      'Une explosion de saveurs exotiques pour voyager sans bouger de chez vous.',
    items: ['Mangue', 'Ananas', 'Banane', 'Papaye'],
  },
  {
    id: 'mix-energie',
    name: 'Panier Énergie',
    price: 5500,
    unit: 'le panier',
    icon: 'Heart',
    color: '#fde8e4',
    description:
      'Le plein de vitamines et de bonne humeur pour démarrer la journée.',
    items: ['Banane', 'Avocat', 'Raisins', 'Orange'],
  },
  {
    id: 'mix-detox',
    name: 'Panier Détox',
    price: 5000,
    unit: 'le panier',
    icon: 'Leaf',
    color: '#eef6e6',
    description:
      'Léger et rafraîchissant, idéal pour se faire du bien tout en douceur.',
    items: ['Orange', 'Goyave', 'Pastèque', 'Citron'],
  },
]
