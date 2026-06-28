import { Routes } from '@angular/router';
import { productsResolver } from './core/resolvers/products.resolver';
import { productDetailResolver } from './core/resolvers/product-detail.resolver';

export const routes: Routes = [
  { path: '', redirectTo: 'products', pathMatch: 'full' },
  {
    path: 'products',
    loadComponent: () =>
      import('./feature/shopping/components/product-list/product-list.component').then(
        (m) => m.ProductListComponent,
      ),
    resolve: { products: productsResolver },
  },
  {
    path: 'products/new',
    loadComponent: () =>
      import('./feature/shopping/components/product-form/product-form.component').then(
        (m) => m.ProductFormComponent,
      ),
  },
  {
    path: 'products/:id/edit',
    loadComponent: () =>
      import('./feature/shopping/components/product-form/product-form.component').then(
        (m) => m.ProductFormComponent,
      ),
    resolve: { product: productDetailResolver },
  },
  {
    path: 'products/:id',
    loadComponent: () =>
      import('./feature/shopping/components/product-details/product-details.component').then(
        (m) => m.ProductDetailsComponent,
      ),
    resolve: { product: productDetailResolver },
  },
  {
    path: 'cart',
    loadComponent: () =>
      import('./feature/shopping/components/cart/cart.component').then((m) => m.CartComponent),
  },
  { path: '**', redirectTo: 'products' },
];
