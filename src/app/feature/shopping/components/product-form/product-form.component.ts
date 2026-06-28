import { NgStyle } from '@angular/common';
import { Component, inject, input, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Product } from '../../../../core/models/product';
import {
  PRODUCT_CATEGORIES,
  ProductFormValue,
} from '../../../../core/models/product-form.model';
import { ProductService } from '../../../../core/services/product.service';
import { HighlightDirective } from '../../../../core/directives/highlight.directive';

type ProductFormGroup = FormGroup<{
  name: FormControl<string>;
  price: FormControl<number>;
  category: FormControl<string>;
  description: FormControl<string>;
  inStock: FormControl<boolean>;
  image: FormControl<string>;
}>;

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, HighlightDirective, NgStyle],
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.css',
})
export class ProductFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly productService = inject(ProductService);

  readonly product = input<Product | null>(null);

  protected form!: ProductFormGroup;
  protected isEditMode = false;
  protected saving = false;
  protected deleting = false;
  protected errorMessage: string | null = null;
  protected readonly categories = PRODUCT_CATEGORIES;

  private editProductId: number | null = null;

  ngOnInit(): void {
    const resolved = this.product() ?? (this.route.snapshot.data['product'] as Product | undefined);
    this.isEditMode = !!resolved;
    if (resolved) {
      this.editProductId = resolved.id;
    }

    this.form = this.fb.nonNullable.group({
      name: [resolved?.name ?? '', [Validators.required, Validators.minLength(3)]],
      price: [resolved?.price ?? 0, [Validators.required, Validators.min(1)]],
      category: [resolved?.category ?? 'Electronics', Validators.required],
      description: [
        resolved?.description ?? '',
        [Validators.required, Validators.minLength(10), Validators.maxLength(500)],
      ],
      inStock: [resolved?.inStock ?? true],
      image: [
        resolved?.image ?? '',
        [Validators.required, Validators.pattern(/^https?:\/\/.+/i)],
      ],
    });
  }

  get pageTitle(): string {
    return this.isEditMode ? 'Edit Product' : 'Add New Product';
  }

  get submitLabel(): string {
    return this.isEditMode ? 'Save Changes' : 'Create Product';
  }

  isInvalid(controlName: keyof ProductFormValue): boolean {
    const control = this.form.get(controlName);
    return !!(control && control.invalid && control.touched);
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving = true;
    this.errorMessage = null;
    const payload = this.form.getRawValue();

    const request$ = this.isEditMode
      ? this.productService.updateProduct(this.editProductId!, payload)
      : this.productService.createProduct(payload);

    request$.subscribe({
      next: (saved) => {
        this.saving = false;
        this.router.navigate(['/products', saved.id]);
      },
      error: () => {
        this.saving = false;
        this.errorMessage = 'Failed to save product. Make sure the API is running.';
      },
    });
  }

  onDelete(): void {
    if (!this.isEditMode || this.editProductId === null) {
      return;
    }

    const name = this.form.controls.name.value;
    if (!confirm(`Delete "${name}" permanently?`)) {
      return;
    }

    this.deleting = true;
    this.errorMessage = null;

    this.productService.deleteProduct(this.editProductId).subscribe({
      next: () => this.router.navigate(['/products']),
      error: () => {
        this.deleting = false;
        this.errorMessage = 'Failed to delete product. Make sure the API is running.';
      },
    });
  }
}
