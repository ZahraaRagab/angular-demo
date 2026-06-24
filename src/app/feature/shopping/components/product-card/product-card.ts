import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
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
export class ProductCard implements OnInit, OnChanges {
  @Input({ required: true }) product!: Product;
  @Input() highlight = false;

  @Output() addToCart = new EventEmitter<Product>();
  @Output() cardSelected = new EventEmitter<Product>();

  lifecycleLog: string[] = [];
  clickCount = 0;

  ngOnInit(): void {
    this.lifecycleLog.push(`ngOnInit: loaded card "${this.product.name}"`);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['highlight']) {
      const status = changes['highlight'].currentValue ? 'enabled' : 'normal';
      this.lifecycleLog.push(`ngOnChanges: highlight → ${status}`);
    }
    if (changes['product'] && !changes['product'].firstChange) {
      this.lifecycleLog.push(`ngOnChanges: product changed to "${this.product.name}"`);
    }
  }

  onAddToCart(event: MouseEvent): void {
    event.stopPropagation();
    this.addToCart.emit(this.product);
  }

  onCardClick(): void {
    this.clickCount++;
    this.cardSelected.emit(this.product);
  }

  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.src = 'https://placehold.co/300x200/e2e8f0/64748b?text=No+Image';
  }
}
