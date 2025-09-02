export interface ProductSize { label: string; priceDelta: number; }
export interface ProductOptionChoice { label: string; priceDelta: number; }
export interface ProductOption { name: string; choices: ProductOptionChoice[]; }

export interface Product {
  _id: string;
  name: string;
  slug: string;
  categoryId: string;
  basePrice: number;
  image?: string;
  sizes: ProductSize[];
  options: ProductOption[];
  isAvailable: boolean;
  createdAt: string;
}
