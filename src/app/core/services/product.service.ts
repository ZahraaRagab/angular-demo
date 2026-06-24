import { Injectable } from '@angular/core';
import { Product } from '../models/product';

@Injectable({ providedIn: 'root' })
export class ProductService {
  readonly products: Product[] = [
    {
      id: 1,
      name: 'Bluetooth Headphones',
      price: 450,
      category: 'Electronics',
      description: 'Wireless over-ear headphones with noise cancellation and 30-hour battery life.',
      inStock: true,
      image: 'https://placehold.co/400x280/3b82f6/ffffff?text=Headphones',
    },
    {
      id: 2,
      name: 'Wireless Mouse',
      price: 120,
      category: 'Electronics',
      description: 'Ergonomic wireless mouse with adjustable DPI and silent clicks.',
      inStock: true,
      image: 'https://placehold.co/400x280/8b5cf6/ffffff?text=Mouse',
    },
    {
      id: 3,
      name: 'Mechanical Keyboard',
      price: 890,
      category: 'Electronics',
      description: 'RGB mechanical keyboard with blue switches and aluminum frame.',
      inStock: true,
      image: 'https://placehold.co/400x280/6366f1/ffffff?text=Keyboard',
    },
    {
      id: 4,
      name: 'Fast Charger',
      price: 180,
      category: 'Accessories',
      description: '65W USB-C fast charger compatible with phones and laptops.',
      inStock: true,
      image: 'https://placehold.co/400x280/22c55e/ffffff?text=Charger',
    },
    {
      id: 5,
      name: 'Phone Case',
      price: 75,
      category: 'Accessories',
      description: 'Shockproof silicone case with raised edges for screen protection.',
      inStock: true,
      image: 'https://placehold.co/400x280/f59e0b/ffffff?text=Case',
    },
    {
      id: 6,
      name: 'Smart Watch',
      price: 1500,
      category: 'Electronics',
      description: 'Fitness smartwatch with heart rate monitor and GPS tracking.',
      inStock: false,
      image: 'https://placehold.co/400x280/ef4444/ffffff?text=Watch',
    },
  ];

  getById(id: number): Product | undefined {
    return this.products.find((p) => p.id === id);
  }
}
