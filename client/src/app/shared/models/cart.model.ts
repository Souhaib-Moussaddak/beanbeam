export interface CartItem {
  productId: string;
  name: string;
  image?: string;
  unitPrice: number; // computed with size/options
  quantity: number;
  size?: string;
  options?: string[];
}
export interface CartState {
  items: CartItem[];
  subtotal: number;
  tax: number;
  total: number;
}
