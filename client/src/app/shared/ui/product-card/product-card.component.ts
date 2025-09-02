import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule, TitleCasePipe } from '@angular/common';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { Product } from '../../models/product.model';

@Component({
  selector: 'bb-product-card',
  standalone: true,
  imports: [CommonModule, TitleCasePipe, CardModule, ButtonModule, TagModule],
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.css']
})
export class ProductCardComponent {
  @Input({ required: true }) product!: Product;
  @Output() select = new EventEmitter<Product>();
}
