import { NgClass, NgStyle, UpperCasePipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '../../../../core/models/product';
import { PricePipe } from '../../../../core/pipes/price.pipe';
import { TruncatePipe } from '../../../../core/pipes/truncate.pipe';
import { HighlightDirective } from '../../../../core/directives/highlight.directive';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [PricePipe, UpperCasePipe, TruncatePipe, RouterLink, NgClass, NgStyle, HighlightDirective],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  readonly product = input.required<Product>();

  readonly addToCart = output<Product>();

  clickCount = 0;

  onAddToCart(event: MouseEvent): void {
    event.stopPropagation();
    event.preventDefault();
    this.addToCart.emit(this.product());
  }

  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.src = 'https://placehold.co/300x200/e2e8f0/64748b?text=No+Image';
    img.setAttribute('data-fallback', 'true');
  }
}
