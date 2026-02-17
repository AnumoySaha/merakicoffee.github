
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: string;
}

export enum MenuCategory {
  SIGNATURE = 'Signature Coffees',
  CLASSIC = 'Classic Brews',
  DESSERTS = 'Desserts',
  LIGHT_BITES = 'Light Bites'
}
