import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartItem } from '../../../../core/models/cart-item.model';
import { ProductCartService } from '../../../../core/services/product-cart.service';
import { EgpCurrencyPipe } from '../../../../core/pipes/egp-currency.pipe';
import { DiscountPipe } from '../../../../core/pipes/discount.pipe';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [EgpCurrencyPipe, RouterLink],
  providers: [DiscountPipe],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css',
})
export class CartComponent {
  private readonly cartService = inject(ProductCartService);
  private readonly discountPipe = inject(DiscountPipe);

  readonly discountPercent = input(10);

  protected readonly cartItems = this.cartService.items;
  protected readonly cartLoading = this.cartService.loading;
  protected readonly cartError = this.cartService.error;

  protected readonly subtotalBeforeDiscount = this.cartService.subtotal;

  protected readonly grandTotal = computed(() => {
    const subtotal = this.cartService.subtotal();
    return this.discountPipe.transform(subtotal, this.discountPercent());
  });

  protected readonly discountAmount = computed(
    () => this.subtotalBeforeDiscount() - this.grandTotal(),
  );

  getLineTotalBeforeDiscount(item: CartItem): number {
    return this.cartService.getLineTotal(item);
  }

  getLineTotalAfterDiscount(item: CartItem): number {
    return this.discountPipe.transform(
      this.getLineTotalBeforeDiscount(item),
      this.discountPercent(),
    );
  }

  onRemove(item: CartItem): void {
    this.cartService.removeItem(item.id);
  }

  onCheckout(): void {
    if (this.cartItems().length === 0) {
      return;
    }
    alert(`Order placed! Grand total: ${this.grandTotal().toFixed(2)} EGP`);
    this.cartService.clearCart();
  }

  retryLoad(): void {
    this.cartService.loadCart();
  }
}
