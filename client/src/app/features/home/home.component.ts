import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { ApiService } from '../../shared/services/api.service';
import { Product } from '../../shared/models/product.model';
import { ProductCardComponent } from '../../shared/ui/product-card/product-card.component';
import { ProductDialogComponent } from '../../shared/ui/product-dialog/product-dialog.component';
import { CartService } from '../../shared/services/cart.service';
import { SkeletonModule } from 'primeng/skeleton';

@Component({
  selector: 'bb-home',
  standalone: true,
  imports: [CommonModule, RouterLink, ButtonModule, ProductCardComponent, ProductDialogComponent, SkeletonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  private api = inject(ApiService);
  private cart = inject(CartService);

  featured = signal<Product[]>([]);
  loading = signal(true);

  dialogOpen = false;
  selected = signal<Product | null>(null);

  ngOnInit() {
    this.api.products().subscribe(list => {
      this.featured.set(list.slice(0, 6));
      this.loading.set(false);
    });
  }

  open(p: Product) { this.selected.set(p); this.dialogOpen = true; }
  onAdd(e: { quantity: number; size?: string; options?: string[]; unitPrice: number }) {
    const p = this.selected()!;
    this.cart.add({
      productId: p._id, name: p.name, image: p.image,
      unitPrice: e.unitPrice, quantity: e.quantity, size: e.size, options: e.options
    });
  }
}
