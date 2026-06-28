export interface ProductFormValue {
  name: string;
  price: number;
  category: string;
  description: string;
  inStock: boolean;
  image: string;
}

export const PRODUCT_CATEGORIES = ['Electronics', 'Accessories', 'Other'] as const;
