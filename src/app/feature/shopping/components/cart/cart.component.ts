import { Component, Input, OnChanges, OnDestroy, OnInit, SimpleChanges, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { CartItem } from '../../../../core/models/cart-item.model';
import { CartService } from '../../../../core/services/cart.service';
import { EgpCurrencyPipe } from '../../../../core/pipes/egp-currency.pipe';
import { DiscountPipe } from '../../../../core/pipes/discount.pipe';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [FormsModule, EgpCurrencyPipe],
    providers: [DiscountPipe],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css',
})
export class CartComponent implements OnInit, OnChanges, OnDestroy {

  private itemsSubscription?: Subscription;
  @Input() discountPercent = 10;
  cartItems: CartItem[] = [];
    constructor(private cartService: CartService, private discountPipe: DiscountPipe){
      }

  ngOnInit(): void {
    this.itemsSubscription = this.cartService.items$.subscribe((items) => {
      this.cartItems = items;
    });
    console.log('[Cart] ngOnInit', this.cartItems);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['discountPercent']) {
      console.log('[Cart] ngOnChanges discount:', changes['discountPercent'].currentValue);
    }
  }

  ngOnDestroy(): void {
    this.itemsSubscription?.unsubscribe();
  }

  get subtotalBeforeDiscount(): number {
    return this.cartService.subtotal;
  }

  get totalAfterDiscount(): number {
    return this.cartItems.reduce(
      (sum, item) =>
        sum + this.discountPipe.transform(item.price * item.quantity, this.discountPercent),
      0,
    );
  }

  getLineTotalBeforeDiscount(item: CartItem): number {
    return item.price * item.quantity;
  }

  getLineTotalAfterDiscount(item: CartItem): number {
    return this.discountPipe.transform(item.price * item.quantity, this.discountPercent);
  }

  onQuantityChange(item: CartItem, value: string): void {
    const quantity = parseInt(value, 10);
    if (isNaN(quantity) || quantity < 1) {
      return;
    }
    this.cartService.updateQuantity(item.id, quantity);
  }

  onRemove(item: CartItem): void {
    this.cartService.removeItem(item.id);
  }

  onCheckout(): void {
    if (this.cartItems.length === 0) {
      return;
    }
    alert(`Order placed! Total: ${this.totalAfterDiscount.toFixed(2)} EGP`);
    this.cartService.clearCart();
  }
}
