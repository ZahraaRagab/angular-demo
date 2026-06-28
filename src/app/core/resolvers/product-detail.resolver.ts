import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { catchError, of } from 'rxjs';
import { Product } from '../models/product';
import { ProductService } from '../services/product.service';

export const productDetailResolver: ResolveFn<Product | RedirectCommand> = (route) => {
  const id = Number(route.paramMap.get('id'));
  const router = inject(Router);

  return inject(ProductService).getProductById(id).pipe(
    catchError(() => of(new RedirectCommand(router.parseUrl('/products')))),
  );
};
