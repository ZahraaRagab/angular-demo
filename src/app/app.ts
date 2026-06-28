import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import {
  NavigationCancel,
  NavigationEnd,
  NavigationError,
  NavigationStart,
} from '@angular/router';
import { ProductCartService } from './core/services/product-cart.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  private readonly router = inject(Router);
  private readonly productCartService = inject(ProductCartService);

  protected readonly navigating = signal(false);
  protected readonly discountPercent = signal(10);

  ngOnInit(): void {
    this.productCartService.loadCart();

    this.router.events
      .pipe(
        filter(
          (event) =>
            event instanceof NavigationStart ||
            event instanceof NavigationEnd ||
            event instanceof NavigationCancel ||
            event instanceof NavigationError,
        ),
      )
      .subscribe((event) => {
        this.navigating.set(event instanceof NavigationStart);
      });
  }

  cycleDiscount(): void {
    const current = this.discountPercent();
    if (current === 0) {
      this.discountPercent.set(10);
    } else if (current === 10) {
      this.discountPercent.set(15);
    } else {
      this.discountPercent.set(0);
    }
  }
}
