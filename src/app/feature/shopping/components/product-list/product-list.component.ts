import { Component, input, output } from '@angular/core';
import { Product } from '../../../../core/models/product';
import { ProductCard } from '../product-card/product-card';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [ProductCard],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css',
})
export class ProductListComponent {
  readonly products = input.required<Product[]>();
  readonly selectedId = input<number | null>(null);
  readonly loading = input(false);

  readonly productSelected = output<Product>();
  readonly addToCart = output<Product>();
}
