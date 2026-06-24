import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CartItem } from '../models/cart-item.model';
import { Product } from '../models/product';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly itemsSubject = new BehaviorSubject<CartItem[]>([]);
  readonly items$ = this.itemsSubject.asObservable();

  get items(): CartItem[] {
    return this.itemsSubject.value;
  }

  get subtotal(): number {
    return this.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  get itemCount(): number {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  }

  addProduct(product: Product, quantity = 1): void {
    const existing = this.items.find((i) => i.id === product.id);
    if (existing) {
      this.updateQuantity(product.id, existing.quantity + quantity);
      return;
    }
    this.setItems([
      ...this.items,
      {
        id: product.id,
        name: product.name,
        price: product.price,
        quantity,
      },
    ]);
  }

  removeItem(id: number): void {
    this.setItems(this.items.filter((item) => item.id !== id));
  }

  updateQuantity(id: number, quantity: number): void {
    if (quantity < 1) {
      this.removeItem(id);
      return;
    }
    this.setItems(
      this.items.map((item) => (item.id === id ? { ...item, quantity } : item)),
    );
  }

  clearCart(): void {
    this.setItems([]);
  }

  getLineTotal(item: CartItem): number {
    return item.price * item.quantity;
  }

  private setItems(items: CartItem[]): void {
    this.itemsSubject.next(items);
  }
}
