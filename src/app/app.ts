import { Component, inject } from '@angular/core';
import { ProductListComponent } from './feature/shopping/components/product-list/product-list.component';
import { ProductDetailsComponent } from './feature/shopping/components/product-details/product-details.component';
import { CartComponent } from './feature/shopping/components/cart/cart.component';
import { Product } from './core/models/product';
import { ProductService } from './core/services/product.service';
import { CartService } from './core/services/cart.service';

@Component({
  selector: 'app-root',
  imports: [ProductListComponent, ProductDetailsComponent, CartComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly productService = inject(ProductService);
  private readonly cartService = inject(CartService);

  protected readonly products = this.productService.products;
  protected selectedProduct: Product | null = this.products[0] ?? null;
  protected discountPercent = 10;

  onProductSelected(product: Product): void {
    this.selectedProduct = product;
  }

  onAddToCart(product: Product): void {
    this.cartService.addProduct(product);
  }

  cycleDiscount(): void {
    if (this.discountPercent === 0) {
      this.discountPercent = 10;
    } else if (this.discountPercent === 10) {
      this.discountPercent = 15;
    } else {
      this.discountPercent = 0;
    }
  }
}
