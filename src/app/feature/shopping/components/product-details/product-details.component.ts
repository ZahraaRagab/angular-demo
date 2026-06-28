import { NgClass, NgStyle } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Product } from '../../../../core/models/product';
import { ProductCartService } from '../../../../core/services/product-cart.service';
import { EgpCurrencyPipe } from '../../../../core/pipes/egp-currency.pipe';
import { TruncatePipe } from '../../../../core/pipes/truncate.pipe';
import { HighlightDirective } from '../../../../core/directives/highlight.directive';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [EgpCurrencyPipe, TruncatePipe, RouterLink, NgClass, NgStyle, HighlightDirective],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css',
})
export class ProductDetailsComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly cartService = inject(ProductCartService);

  protected get resolvedProduct(): Product | null {
    const data = this.route.snapshot.data['product'];
    return data && typeof data === 'object' && 'id' in data ? (data as Product) : null;
  }

  onAddToCart(): void {
    const selected = this.resolvedProduct;
    if (selected?.inStock) {
      this.cartService.addProduct(selected);
    }
  }
}
