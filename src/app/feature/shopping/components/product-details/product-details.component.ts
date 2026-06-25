import { Component, input, output } from '@angular/core';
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
  readonly product = input<Product | null>(null);
  readonly addToCart = output<Product>();

  onAddToCart(): void {
    const selected = this.product();
    if (selected?.inStock) {
      this.addToCart.emit(selected);
    }
  }
}
