import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../../../../core/models/product';
import { EgpCurrencyPipe } from '../../../../core/pipes/egp-currency.pipe';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [EgpCurrencyPipe],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css',
})
export class ProductListComponent {
  @Input({ required: true }) products: Product[] = [];
  @Input() selectedId: number | null = null;

  @Output() productSelected = new EventEmitter<Product>();

  onSelect(product: Product): void {
    this.productSelected.emit(product);
  }
}
