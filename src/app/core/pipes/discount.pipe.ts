import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'discount', standalone: true })
export class DiscountPipe implements PipeTransform {
  transform(price: number, discountPercent = 0): number {
    if (!discountPercent) {
      return price;
    }
    return price - price * (discountPercent / 100);
  }
}
