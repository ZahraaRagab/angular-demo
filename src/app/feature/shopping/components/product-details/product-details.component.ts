import { NgClass, NgStyle } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Product } from '../../../../core/models/product';
import { ProductCartService } from '../../../../core/services/product-cart.service';
import { ProductService } from '../../../../core/services/product.service';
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
  private readonly router = inject(Router);
  private readonly cartService = inject(ProductCartService);
  private readonly productService = inject(ProductService);

  protected readonly deleting = signal(false);
  protected readonly deleteError = signal<string | null>(null);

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

  onDelete(): void {
    const product = this.resolvedProduct;
    if (!product) {
      return;
    }

    if (!confirm(`Delete "${product.name}" permanently?`)) {
      return;
    }

    this.deleting.set(true);
    this.deleteError.set(null);

    this.productService.deleteProduct(product.id).subscribe({
      next: () => this.router.navigate(['/products']),
      error: () => {
        this.deleting.set(false);
        this.deleteError.set('Failed to delete product. Make sure the API is running.');
      },
    });
  }
}
