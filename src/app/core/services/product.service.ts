import { computed, inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product } from '../models/product';
import { API_URL } from '../config/api-url';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly http = inject(HttpClient);

  private readonly _products = signal<Product[]>([]);
  private readonly _loading = signal(false);
  private readonly _error = signal<string | null>(null);

  readonly products = this._products.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly error = this._error.asReadonly();
  readonly productCount = computed(() => this._products().length);

  loadProducts(): void {
    this._loading.set(true);
    this._error.set(null);

    this.http.get<Product[]>(API_URL.products).subscribe({
      next: (products) => {
        this._products.set(products);
        this._loading.set(false);
      },
      error: () => {
        this._error.set('Failed to load products from API.');
        this._loading.set(false);
      },
    });
  }

  getById(id: number): Product | undefined {
    return this._products().find((product) => product.id === id);
  }
}
