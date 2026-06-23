export type MenuCategory = 'starter' | 'main course' | 'dessert' | 'drink' | 'special';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description?: string;
  ingredients?: string;
  allergens?: string;
  price: number;
  available: boolean;
  preparationTime?: number;
  imageUrl?: string;
}
