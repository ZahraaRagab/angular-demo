import { computed, inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { Product } from '../models/product';
import { API_URL } from '../config/api-url';

export type ProductPayload = Omit<Product, 'id'>;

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

  getAll(): Observable<Product[]> {
    this._loading.set(true);
    this._error.set(null);

    return this.http.get<Product[]>(API_URL.products).pipe(
      tap({
        next: (products) => {
          this._products.set(products);
          this._loading.set(false);
        },
        error: () => {
          this._error.set('Failed to load products from API.');
          this._loading.set(false);
        },
      }),
    );
  }

  getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(`${API_URL.products}/${id}`);
  }

  createProduct(product: ProductPayload): Observable<Product> {
    return this.http.post<Product>(API_URL.products, product).pipe(
      tap((created) => this._products.update((items) => [...items, created])),
    );
  }

  updateProduct(id: number, product: ProductPayload): Observable<Product> {
    return this.http.put<Product>(`${API_URL.products}/${id}`, { ...product, id }).pipe(
      tap((updated) =>
        this._products.update((items) =>
          items.map((item) => (item.id === id ? updated : item)),
        ),
      ),
    );
  }

  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${API_URL.products}/${id}`).pipe(
      tap(() => this._products.update((items) => items.filter((item) => item.id !== id))),
    );
  }
}
