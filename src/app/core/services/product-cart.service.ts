import { computed, inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CartItem } from '../models/cart-item.model';
import { Product } from '../models/product';
import { API_URL } from '../config/api-url';

@Injectable({ providedIn: 'root' })
export class ProductCartService {
  private readonly http = inject(HttpClient);

  private readonly _items = signal<CartItem[]>([]);
  private readonly _loading = signal(false);
  private readonly _error = signal<string | null>(null);

  readonly items = this._items.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly error = this._error.asReadonly();

  readonly itemCount = computed(() =>
    this._items().reduce((sum, item) => sum + item.quantity, 0),
  );

  readonly subtotal = computed(() =>
    this._items().reduce((sum, item) => sum + item.price * item.quantity, 0),
  );

  readonly grandTotal = computed(() => this.subtotal());

  loadCart(): void {
    this._loading.set(true);
    this._error.set(null);

    this.http.get<CartItem[]>(API_URL.cart).subscribe({
      next: (items) => {
        this._items.set(items);
        this._loading.set(false);
      },
      error: () => {
        this._error.set('Failed to load cart from API.');
        this._loading.set(false);
      },
    });
  }

  addProduct(product: Product, quantity = 1): void {
    const existing = this._items().find((item) => item.id === product.id);

    if (existing) {
      this.updateQuantity(product.id, existing.quantity + quantity);
      return;
    }

    const newItem: CartItem = {
      id: product.id,
      name: product.name,
      price: product.price,
      quantity,
    };

    this.http.post<CartItem>(API_URL.cart, newItem).subscribe({
      next: (item) => this._items.update((items) => [...items, item]),
      error: () => this._error.set('Failed to add product to cart.'),
    });
  }

  removeItem(id: number): void {
    this.http.delete<void>(`${API_URL.cart}/${id}`).subscribe({
      next: () => this._items.update((items) => items.filter((item) => item.id !== id)),
      error: () => this._error.set('Failed to remove item from cart.'),
    });
  }

  updateQuantity(id: number, quantity: number): void {
    if (quantity < 1) {
      this.removeItem(id);
      return;
    }

    this.http.patch<CartItem>(`${API_URL.cart}/${id}`, { quantity }).subscribe({
      next: (updated) =>
        this._items.update((items) =>
          items.map((item) => (item.id === id ? updated : item)),
        ),
      error: () => this._error.set('Failed to update cart item quantity.'),
    });
  }

  clearCart(): void {
    const items = this._items();
    if (items.length === 0) {
      return;
    }

    items.forEach((item) => {
      this.http.delete<void>(`${API_URL.cart}/${item.id}`).subscribe({
        next: () => this._items.update((current) => current.filter((i) => i.id !== item.id)),
      });
    });
  }

  getLineTotal(item: CartItem): number {
    return item.price * item.quantity;
  }
}
