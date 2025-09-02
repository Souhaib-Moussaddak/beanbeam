import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CartService } from '../../shared/services/cart.service';
import { ApiService } from '../../shared/services/api.service';
import { MessageService } from 'primeng/api';
import { TableModule } from 'primeng/table';
import { InputNumberModule } from 'primeng/inputnumber';
import { ButtonModule } from 'primeng/button';
import { SelectButtonModule } from 'primeng/selectbutton';
import { InputTextModule } from 'primeng/inputtext';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bb-cart',
  standalone: true,
  imports: [
    CommonModule, FormsModule, ReactiveFormsModule, RouterLink,
    TableModule, InputNumberModule, ButtonModule, SelectButtonModule, InputTextModule
  ],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent {
  private cart = inject(CartService);
  private fb = inject(FormBuilder);
  private api = inject(ApiService);
  private toast = inject(MessageService);

  items = computed(() => this.cart.state().items);
  subtotal = computed(() => this.cart.state().subtotal);
  tax = computed(() => this.cart.state().tax);
  total = computed(() => this.cart.state().total);

  modes = [{ label: 'Takeaway', value: 'Takeaway' }, { label: 'On-site', value: 'On-site' }];

  form = this.fb.group({
    name: ['', [Validators.required]],
    phone: ['', [Validators.required, Validators.minLength(6)]],
    mode: ['Takeaway', [Validators.required]]
  });

  updateQty(i: number, q: number) { this.cart.updateQuantity(i, q); }
  remove(i: number) { this.cart.remove(i); }
  clear() { this.cart.clear(); }

  canPlace() { return this.items().length > 0 && this.form.valid; }

  placeOrder() {
    const payload = {
      items: this.items().map(i => ({
        productId: i.productId, quantity: i.quantity, size: i.size, options: i.options
      })),
      customer: this.form.value as any
    };
    this.api.createOrder(payload).subscribe({
      next: (order) => {
        this.toast.add({ severity: 'success', summary: 'Order placed', detail: `Code: ${order.orderCode}`, life: 4000 });
        this.cart.clear();
      },
      error: () => this.toast.add({ severity: 'error', summary: 'Order failed', life: 3000 })
    });
  }
}
