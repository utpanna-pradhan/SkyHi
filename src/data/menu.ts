export type MenuCategory =
  | 'Starters'
  | "Chef's Pick"
  | 'Main Course'
  | 'Pizza'
  | 'Pasta'
  | 'Drinks'
  | 'Popular';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  categories: MenuCategory[];
  tag?: string;
  image: string;
  alt: string;
}

export const menuFilters = [
  'All',
  'Popular',
  "Chef's Pick",
  'Starters',
  'Main Course',
  'Pizza',
  'Pasta',
  'Drinks',
] as const;

export type MenuFilter = (typeof menuFilters)[number];

export const menuItems: MenuItem[] = [
  {
    id: 'drums-of-heaven',
    name: 'Drums of Heaven',
    description: 'Crisp chicken, house glaze, sesame',
    price: 420,
    categories: ['Starters', "Chef's Pick"],
    tag: 'POPULAR',
    image:
      'https://images.pexels.com/photos/36097084/pexels-photo-36097084.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Crispy glazed chicken drumsticks with sesame',
  },
  {
    id: 'veg-chaman',
    name: 'Veg Chaman',
    description: 'Garden vegetables, aromatic cream sauce',
    price: 360,
    categories: ['Main Course', "Chef's Pick"],
    tag: "CHEF'S PICK",
    image:
      'https://images.pexels.com/photos/11188417/pexels-photo-11188417.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Creamy paneer curry with fresh herbs',
  },
  {
    id: 'handi-tandoori-chicken',
    name: 'Handi Tandoori Chicken',
    description: 'Charred chicken, smoky tandoor spices',
    price: 520,
    categories: ['Main Course', 'Starters'],
    image:
      'https://images.pexels.com/photos/5031943/pexels-photo-5031943.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Tandoori chicken with lime and herbs',
  },
  {
    id: 'farm-fresh-pizza',
    name: 'Farm Fresh Pizza',
    description: 'Stone-baked, mozzarella, seasonal toppings',
    price: 480,
    categories: ['Pizza'],
    image:
      'https://images.pexels.com/photos/12096782/pexels-photo-12096782.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Freshly baked margherita pizza with basil',
  },
  {
    id: 'chicken-lasagna',
    name: 'Chicken Lasagna',
    description: 'Layered pasta, slow-cooked tomato, cheese',
    price: 460,
    categories: ['Pasta', "Chef's Pick"],
    image:
      'https://images.pexels.com/photos/13823542/pexels-photo-13823542.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Cheesy layered chicken lasagna slice',
  },
  {
    id: 'virgin-mango-chilli',
    name: 'Virgin Mango Chilli',
    description: 'Mango, lime, chilli and sparkling soda',
    price: 220,
    categories: ['Drinks'],
    tag: 'REFRESHING',
    image:
      'https://images.pexels.com/photos/38233296/pexels-photo-38233296.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Mango mocktail with fresh fruit slices',
  },
  {
    id: 'paneer-tikka-masala',
    name: 'Paneer Tikka Masala',
    description: 'Charred paneer, spiced tomato gravy',
    price: 380,
    categories: ['Main Course'],
    image:
      'https://images.pexels.com/photos/30858420/pexels-photo-30858420.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Paneer tikka masala with fresh garnish',
  },
  {
    id: 'margherita-pizza',
    name: 'Classic Margherita',
    description: 'San Marzano, mozzarella, basil',
    price: 440,
    categories: ['Pizza', 'Popular'],
    tag: 'POPULAR',
    image:
      'https://images.pexels.com/photos/10802332/pexels-photo-10802332.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Wood-fired margherita pizza with basil',
  },
  {
    id: 'twilight-cocktail',
    name: 'Twilight Spritz',
    description: 'Berry, citrus, soda and a golden rim',
    price: 320,
    categories: ['Drinks', 'Popular'],
    tag: 'POPULAR',
    image:
      'https://images.pexels.com/photos/36630828/pexels-photo-36630828.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Two vibrant cocktails with berries and ice',
  },
  {
    id: 'chocolate-decadence',
    name: 'Chocolate Decadence',
    description: 'Dark chocolate, caramel, sea salt',
    price: 290,
    categories: ['Drinks', "Chef's Pick"],
    tag: "CHEF'S PICK",
    image:
      'https://images.pexels.com/photos/34932080/pexels-photo-34932080.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Chocolate cake with caramel drizzle',
  },
  {
    id: 'pesto-pasta',
    name: 'Basil Pesto Penne',
    description: 'Fresh basil pesto, parmesan, pine nuts',
    price: 430,
    categories: ['Pasta'],
    image:
      'https://images.pexels.com/photos/20003759/pexels-photo-20003759.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Baked pasta dish with fresh garnish',
  },
  {
    id: 'chicken-tikka',
    name: 'Chicken Tikka Skewers',
    description: 'Yoghurt-marinated, char-grilled, mint chutney',
    price: 460,
    categories: ['Starters', 'Popular'],
    tag: 'POPULAR',
    image:
      'https://images.pexels.com/photos/29173114/pexels-photo-29173114.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Chicken tikka with green chutney',
  },
];

export const filterItems = (filter: MenuFilter): MenuItem[] => {
  if (filter === 'All') return menuItems;
  if (filter === 'Popular') return menuItems.filter((i) => i.tag === 'POPULAR');
  if (filter === "Chef's Pick") return menuItems.filter((i) => i.tag === "CHEF'S PICK");
  return menuItems.filter((i) => i.categories.includes(filter as MenuCategory));
};
