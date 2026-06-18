import type { Product } from '../../types';

export type ReviewCategory = 'camera' | 'sensor' | 'accessory';

export type ReviewLine = {
  product: Product;
  variantId?: string;
  qty: number;
};

export type ReviewGroups = Record<string, ReviewLine[]>;

export type ReviewTotals = {
  subtotal: number;
  compareSubtotal: number;
  savings: number;
  itemCount: number;
};
