import { Component, input, output } from '@angular/core';
import { UpperCasePipe } from '@angular/common';
import { Product } from '../../../../core/models/product';
import { PricePipe } from '../../../../core/pipes/price.pipe';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [PricePipe, UpperCasePipe],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  readonly product = input.required<Product>();
  readonly highlight = input(false);

  readonly addToCart = output<Product>();
  readonly cardSelected = output<Product>();

  clickCount = 0;

  onAddToCart(event: MouseEvent): void {
    event.stopPropagation();
    this.addToCart.emit(this.product());
  }

  onCardClick(): void {
    this.clickCount++;
    this.cardSelected.emit(this.product());
  }

  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.src = 'https://placehold.co/300x200/e2e8f0/64748b?text=No+Image';
  }
}
