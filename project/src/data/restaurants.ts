export const restaurants = [
  {
    id: 'RST-1',
    name: 'Sunrise Kitchen',
    cuisine: 'Nigerian',
    deliveryMinor: 150000,
    menu: [
      { id: 'ITEM-1', name: 'Jollof Rice', priceMinor: 350000 },
      { id: 'ITEM-2', name: 'Grilled Chicken', priceMinor: 420000 }
    ]
  },
  {
    id: 'RST-2',
    name: 'Green Bowl',
    cuisine: 'Healthy',
    deliveryMinor: 120000,
    menu: [
      { id: 'ITEM-3', name: 'Vegetable Bowl', priceMinor: 380000 },
      { id: 'ITEM-4', name: 'Fruit Mix', priceMinor: 250000 }
    ]
  }
] as const
