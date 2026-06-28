import { NgClass, NgStyle } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Product } from '../../../../core/models/product';
import { ProductCartService } from '../../../../core/services/product-cart.service';
import { ProductService } from '../../../../core/services/product.service';
import { TruncatePipe } from '../../../../core/pipes/truncate.pipe';
import { UnlessDirective } from '../../../../core/directives/unless.directive';
import { HighlightDirective } from '../../../../core/directives/highlight.directive';
import { ProductCard } from '../product-card/product-card';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [ProductCard, RouterLink, NgClass, NgStyle, TruncatePipe, UnlessDirective, HighlightDirective],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css',
})
export class ProductListComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly cartService = inject(ProductCartService);
  private readonly productService = inject(ProductService);

  protected get resolvedProducts(): Product[] {
    return (this.route.snapshot.data['products'] as Product[]) ?? [];
  }

  protected get loadError(): string | null {
    return this.productService.error();
  }

  onAddToCart(product: Product): void {
    this.cartService.addProduct(product);
  }

  retryLoad(): void {
    this.productService.getAll().subscribe();
  }
}
