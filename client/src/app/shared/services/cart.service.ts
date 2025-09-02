import { Injectable, signal } from '@angular/core';
import { CartItem, CartState } from '../models/cart.model';

const KEY = 'bb_cart_v1';
const TAX_RATE = 0.1; // display-only; server is source of truth

function calc(items: CartItem[]): CartState {
  const subtotal = Math.round(items.reduce((s, i) => s + i.unitPrice * i.quantity, 0) * 100) / 100;
  const tax = Math.round(subtotal * TAX_RATE * 100) / 100;
  const total = Math.round((subtotal + tax) * 100) / 100;
  return { items, subtotal, tax, total };
}

@Injectable({ providedIn: 'root' })
export class CartService {
  state = signal<CartState>(calc(JSON.parse(localStorage.getItem(KEY) || '[]')));

  private save() { localStorage.setItem(KEY, JSON.stringify(this.state().items)); }

  add(item: CartItem) {
    const items = [...this.state().items];
    const idx = items.findIndex(i =>
      i.productId === item.productId && i.size === item.size && JSON.stringify(i.options||[]) === JSON.stringify(item.options||[])
    );
    if (idx >= 0) items[idx].quantity += item.quantity;
    else items.push(item);
    this.state.set(calc(items)); this.save();
  }

  updateQuantity(index: number, q: number) {
    const items = [...this.state().items];
    items[index].quantity = Math.max(1, q);
    this.state.set(calc(items)); this.save();
  }

  remove(index: number) {
    const items = [...this.state().items]; items.splice(index, 1);
    this.state.set(calc(items)); this.save();
  }

  clear() { this.state.set(calc([])); this.save(); }
}
