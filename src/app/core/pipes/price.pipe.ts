import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'price', standalone: true })
export class PricePipe implements PipeTransform {
  transform(value: number, currency = 'EGP'): string {
    if (value == null || isNaN(value)) {
      return `0 ${currency}`;
    }
    return `${value.toLocaleString('en-US')} ${currency}`;
  }
}
