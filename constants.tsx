
import { MenuItem, MenuCategory } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 's1',
    name: 'Saffron Pistachio Latte',
    description: 'Double shot espresso infused with saffron-pistachio cream and gold leaf.',
    price: '₹420',
    category: MenuCategory.SIGNATURE
  },
  {
    id: 's2',
    name: 'Meraki Cold Brew',
    description: '18-hour slow steeped single-origin beans with a hint of orange zest.',
    price: '₹380',
    category: MenuCategory.SIGNATURE
  },
  {
    id: 'c1',
    name: 'Cortado',
    description: 'Equal parts espresso and warm silky milk.',
    price: '₹280',
    category: MenuCategory.CLASSIC
  },
  {
    id: 'c2',
    name: 'Flat White',
    description: 'Micro-foam milk poured over double ristretto shots.',
    price: '₹310',
    category: MenuCategory.CLASSIC
  },
  {
    id: 'd1',
    name: 'Tiramisu Cheesecake',
    description: 'A fusion of Italian tiramisu and creamy baked cheesecake.',
    price: '₹450',
    category: MenuCategory.DESSERTS
  },
  {
    id: 'd2',
    name: 'Warm Apple Frangipane',
    description: 'Served with vanilla bean gelato and salted caramel drizzle.',
    price: '₹390',
    category: MenuCategory.DESSERTS
  },
  {
    id: 'b1',
    name: 'Avocado Tartine',
    description: 'Sourdough toast, smashed hass avocado, dukkah, and microgreens.',
    price: '₹480',
    category: MenuCategory.LIGHT_BITES
  },
  {
    id: 'b2',
    name: 'Truffle Mushroom Melt',
    description: 'Wild mushrooms, truffle oil, and gruyere on artisanal ciabatta.',
    price: '₹520',
    category: MenuCategory.LIGHT_BITES
  }
];

export const GALLERY_IMAGES = [
  { url: 'https://picsum.photos/id/425/800/1000', title: 'Aesthetic Pour Over' },
  { url: 'https://picsum.photos/id/635/800/600', title: 'Cozy Interiors' },
  { url: 'https://picsum.photos/id/491/600/800', title: 'Fresh Pastries' },
  { url: 'https://picsum.photos/id/312/800/800', title: 'Latte Art' },
  { url: 'https://picsum.photos/id/1060/800/1200', title: 'The Roast' },
  { url: 'https://picsum.photos/id/30/800/600', title: 'Outdoor Seating' },
];
