import type { Product, Vendor } from './types';

export const vendors: Vendor[] = [
  { id: 'v1', name: 'Gourmet Burgers' },
  { id: 'v2', name: 'Pizza Palace' },
  { id: 'v3', name: 'Sushi Central' },
  { id: 'v4', name: 'Taco Town' },
];

export const products: Product[] = [
  {
    id: 'p1',
    name: 'Classic Cheeseburger',
    description: 'A juicy beef patty with melted cheddar cheese, lettuce, tomato, and our special sauce.',
    price: 12.99,
    imageUrl: 'https://placehold.co/600x400.png',
    vendor: vendors[0],
    category: 'Burgers',
  },
  {
    id: 'p2',
    name: 'Margherita Pizza',
    description: 'Classic pizza with fresh mozzarella, San Marzano tomatoes, fresh basil, salt, and extra-virgin olive oil.',
    price: 15.50,
    imageUrl: 'https://placehold.co/600x400.png',
    vendor: vendors[1],
    category: 'Pizza',
  },
  {
    id: 'p3',
    name: 'California Roll',
    description: 'An inside-out sushi roll with imitation crab, avocado, and cucumber.',
    price: 8.99,
    imageUrl: 'https://placehold.co/600x400.png',
    vendor: vendors[2],
    category: 'Sushi',
  },
  {
    id: 'p4',
    name: 'Carne Asada Tacos',
    description: 'Three grilled steak tacos topped with onion, cilantro, and a side of salsa.',
    price: 10.00,
    imageUrl: 'https://placehold.co/600x400.png',
    vendor: vendors[3],
    category: 'Tacos',
  },
  {
    id: 'p5',
    name: 'Veggie Burger',
    description: 'A delicious plant-based patty with all the classic fixings.',
    price: 11.99,
    imageUrl: 'https://placehold.co/600x400.png',
    vendor: vendors[0],
    category: 'Burgers',
  },
  {
    id: 'p6',
    name: 'Pepperoni Pizza',
    description: 'A crowd-pleaser with zesty pepperoni and melted mozzarella.',
    price: 16.50,
    imageUrl: 'https://placehold.co/600x400.png',
    vendor: vendors[1],
    category: 'Pizza',
  },
  {
    id: 'p7',
    name: 'Spicy Tuna Roll',
    description: 'Tuna, spicy mayo, and cucumber, rolled up for a kick.',
    price: 9.50,
    imageUrl: 'https://placehold.co/600x400.png',
    vendor: vendors[2],
    category: 'Sushi',
  },
  {
    id: 'p8',
    name: 'Al Pastor Tacos',
    description: 'Savory and sweet marinated pork tacos with pineapple.',
    price: 10.50,
    imageUrl: 'https://placehold.co/600x400.png',
    vendor: vendors[3],
    category: 'Tacos',
  },
];

export const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];

export const userHistory = `
- Viewed: Classic Cheeseburger
- Purchased: Margherita Pizza
- Viewed: Spicy Tuna Roll
- Added to Watchlist: Gourmet Burgers (vendor)
- Searched for: "tacos"
`;
