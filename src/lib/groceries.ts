export type Category = "Fruits" | "Vegetables" | "Dairy" | "Bakery" | "Pantry";

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  unit: string;
  emoji: string;
  tag?: string;
}

export const PRODUCTS: Product[] = [
  { id: "p1", name: "Hass Avocados", category: "Fruits", price: 1.8, unit: "each", emoji: "🥑", tag: "Ripe today" },
  { id: "p2", name: "Strawberries", category: "Fruits", price: 4.5, unit: "punnet", emoji: "🍓", tag: "Local" },
  { id: "p3", name: "Bananas", category: "Fruits", price: 0.6, unit: "lb", emoji: "🍌" },
  { id: "p4", name: "Heirloom Tomatoes", category: "Vegetables", price: 3.2, unit: "lb", emoji: "🍅", tag: "Vine-ripened" },
  { id: "p5", name: "Rainbow Carrots", category: "Vegetables", price: 2.4, unit: "bunch", emoji: "🥕" },
  { id: "p6", name: "Broccoli Crowns", category: "Vegetables", price: 1.9, unit: "head", emoji: "🥦" },
  { id: "p7", name: "Farmhouse Eggs", category: "Dairy", price: 5.5, unit: "dozen", emoji: "🥚", tag: "Pasture-raised" },
  { id: "p8", name: "Whole Milk", category: "Dairy", price: 3.4, unit: "half gal", emoji: "🥛" },
  { id: "p9", name: "Aged Cheddar", category: "Dairy", price: 6.8, unit: "8 oz", emoji: "🧀" },
  { id: "p10", name: "Sourdough Loaf", category: "Bakery", price: 5.0, unit: "loaf", emoji: "🍞", tag: "Baked today" },
  { id: "p11", name: "Butter Croissant", category: "Bakery", price: 2.75, unit: "each", emoji: "🥐" },
  { id: "p12", name: "Olive Oil", category: "Pantry", price: 12.0, unit: "500ml", emoji: "🫒", tag: "Cold-pressed" },
];

export const CATEGORIES: Category[] = ["Fruits", "Vegetables", "Dairy", "Bakery", "Pantry"];
