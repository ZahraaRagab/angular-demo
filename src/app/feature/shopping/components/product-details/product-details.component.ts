import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../../../../core/models/product';
import { EgpCurrencyPipe } from '../../../../core/pipes/egp-currency.pipe';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [EgpCurrencyPipe],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css',
})
export class ProductDetailsComponent {
  @Input() product: Product | null = null;
  @Output() addToCart = new EventEmitter<Product>();

  onAddToCart(): void {
    if (this.product?.inStock) {
      this.addToCart.emit(this.product);
    }
  }
}
