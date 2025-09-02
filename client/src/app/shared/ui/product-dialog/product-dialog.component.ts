import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { SelectButtonModule } from 'primeng/selectbutton';
import { InputNumberModule } from 'primeng/inputnumber';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { Product } from '../../models/product.model';

type Choice = { label: string; priceDelta: number };

@Component({
  selector: 'bb-product-dialog',
  standalone: true,
  imports: [CommonModule, FormsModule, DialogModule, SelectButtonModule, InputNumberModule, ButtonModule, TagModule],
  templateUrl: './product-dialog.component.html',
  styleUrls: ['./product-dialog.component.css']
})
export class ProductDialogComponent {
  @Input() product: Product | null = null;
  @Input() visible = false;
  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() closed = new EventEmitter<void>();
  @Output() addToCart = new EventEmitter<{ quantity: number; size?: string; options?: string[]; unitPrice: number }>();

  // may be single Choice or array (depending on [multiple])
  size: Choice | undefined;
  selectedOptions: Choice | Choice[] | null = null;
  quantity = 1;

  get sizeOptions(): Choice[] {
    return this.product?.sizes ?? [];
  }

  get choiceOptions(): Choice[] {
    return (this.product?.options ?? []).flatMap(o => o.choices);
  }

  private optionsPriceDelta(): number {
    const o = this.selectedOptions;
    if (Array.isArray(o)) return o.reduce((s, c) => s + (c?.priceDelta ?? 0), 0);
    if (o) return o.priceDelta ?? 0;
    return 0;
  }

  private optionLabels(): string[] {
    const o = this.selectedOptions;
    if (Array.isArray(o)) return o.map(x => x.label);
    return o ? [o.label] : [];
  }

  get unitPrice(): number {
    if (!this.product) return 0;
    let price = this.product.basePrice;
    if (this.size) price += this.size.priceDelta;
    price += this.optionsPriceDelta();
    return Math.round(price * 100) / 100;
  }

  onHide() {
    this.visible = false;
    this.visibleChange.emit(false);
    this.closed.emit();
  }

  close() {
    this.visible = false;
    this.visibleChange.emit(false);
    this.closed.emit();
  }

  add() {
    this.addToCart.emit({
      quantity: this.quantity,
      size: this.size?.label,
      options: this.optionLabels(),
      unitPrice: this.unitPrice
    });
    this.close();
  }
}
