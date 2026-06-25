import { Component, effect, inject, signal } from '@angular/core';
import { ProductListComponent } from './feature/shopping/components/product-list/product-list.component';
import { ProductDetailsComponent } from './feature/shopping/components/product-details/product-details.component';
import { CartComponent } from './feature/shopping/components/cart/cart.component';
import { Product } from './core/models/product';
import { ProductService } from './core/services/product.service';
import { ProductCartService } from './core/services/product-cart.service';

@Component({
  selector: 'app-root',
  imports: [ProductListComponent, ProductDetailsComponent, CartComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly productService = inject(ProductService);
  private readonly productCartService = inject(ProductCartService);

  protected readonly products = this.productService.products;
  protected readonly productsLoading = this.productService.loading;
  protected readonly productsError = this.productService.error;
  protected readonly selectedProduct = signal<Product | null>(null);
  protected readonly discountPercent = signal(10);

  constructor() {
    this.productService.loadProducts();
    this.productCartService.loadCart();

    effect(() => {
      const products = this.products();
      if (products.length > 0 && this.selectedProduct() === null) {
        this.selectedProduct.set(products[0]);
      }
    });
  }

  onProductSelected(product: Product): void {
    this.selectedProduct.set(product);
  }

  onAddToCart(product: Product): void {
    this.productCartService.addProduct(product);
  }

  cycleDiscount(): void {
    const current = this.discountPercent();
    if (current === 0) {
      this.discountPercent.set(10);
    } else if (current === 10) {
      this.discountPercent.set(15);
    } else {
      this.discountPercent.set(0);
    }
  }
}
