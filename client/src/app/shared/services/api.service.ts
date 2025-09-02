import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Category } from '../models/category.model';
import { Product } from '../models/product.model';
import { CreateOrderPayload, OrderResponse } from '../models/order.model';
import { FeedbackList, FeedbackPayload } from '../models/feedback.model';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  private base = environment.apiBaseUrl;

  categories() { return this.http.get<Category[]>(`${this.base}/api/categories`); }
  products(params?: { category?: string; q?: string }) {
    const q = new URLSearchParams(params as any).toString();
    return this.http.get<Product[]>(`${this.base}/api/products${q ? `?${q}` : ''}`);
  }
  productBySlug(slug: string) { return this.http.get<Product>(`${this.base}/api/products/${slug}`); }

  createOrder(payload: CreateOrderPayload) {
    return this.http.post<OrderResponse>(`${this.base}/api/orders`, payload);
  }

  createFeedback(payload: FeedbackPayload) {
    return this.http.post(`${this.base}/api/feedback`, payload);
  }
  listFeedback(page = 1, limit = 10) {
    return this.http.get<FeedbackList>(`${this.base}/api/feedback?page=${page}&limit=${limit}`);
  }

  sendMessage(data: { name: string; email: string; message: string }) {
    return this.http.post(`${this.base}/api/messages`, data);
  }
}
