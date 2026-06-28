import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { catchError, of } from 'rxjs';
import { Product } from '../models/product';
import { ProductService } from '../services/product.service';

export const productsResolver: ResolveFn<Product[]> = () => {
  return inject(ProductService).getAll().pipe(catchError(() => of([])));
};
