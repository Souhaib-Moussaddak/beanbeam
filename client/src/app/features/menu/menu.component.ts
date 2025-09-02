import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../shared/services/api.service';
import { Category } from '../../shared/models/category.model';
import { Product } from '../../shared/models/product.model';
import { InputTextModule } from 'primeng/inputtext';
import { SkeletonModule } from 'primeng/skeleton';
import { ButtonModule } from 'primeng/button';
import { ProductCardComponent } from '../../shared/ui/product-card/product-card.component';
import { ProductDialogComponent } from '../../shared/ui/product-dialog/product-dialog.component';
import { CartService } from '../../shared/services/cart.service';

@Component({
  selector: 'bb-menu',
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    InputTextModule, SkeletonModule, ButtonModule,
    ProductCardComponent, ProductDialogComponent
  ],
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent implements OnInit {
  private api = inject(ApiService);
  private cart = inject(CartService);

  categories = signal<Category[]>([]);
  products = signal<Product[]>([]);
  loading = signal(true);

  // ✅ make them signals
  category = signal<string | null>(null);
  q = signal('');

  dialogOpen = false;
  selected = signal<Product | null>(null);

  ngOnInit() {
    this.api.categories().subscribe(c => this.categories.set(c));
    this.api.products().subscribe(p => { this.products.set(p); this.loading.set(false); });
  }

  private catSlugById = (id: string) => this.categories().find(c => c._id === id)?.slug;

  filtered = computed(() => {
    const txt = this.q().trim().toLowerCase();
    const cat = this.category();
    return this.products().filter(p => {
      const okCat = !cat || this.catSlugById(p.categoryId) === cat;
      const okTxt = txt ? (p.name.toLowerCase().includes(txt) || p.slug.includes(txt)) : true;
      return okCat && okTxt;
    });
  });

  open(p: Product) { this.selected.set(p); this.dialogOpen = true; }
  onAdd(e: { quantity: number; size?: string; options?: string[]; unitPrice: number }) {
    const p = this.selected()!;
    this.cart.add({
      productId: p._id, name: p.name, image: p.image,
      unitPrice: e.unitPrice, quantity: e.quantity, size: e.size, options: e.options
    });
  }
}
