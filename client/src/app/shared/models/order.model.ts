export type OrderMode = 'Takeaway' | 'On-site';
export interface OrderItemPayload {
  productId: string;
  quantity: number;
  size?: string;
  options?: string[];
}
export interface CreateOrderPayload {
  items: OrderItemPayload[];
  customer: { name: string; phone: string; mode: OrderMode };
}
export interface OrderResponse {
  _id: string;
  orderCode: string;
  subtotal: number;
  tax: number;
  total: number;
}
