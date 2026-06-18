import { createContext } from 'react';
import type { Product, SelectionMap, StepConfig } from '../types';

export interface SystemContextValue {
  products: Product[];
  steps: StepConfig[];
  selections: SelectionMap;
  openStep: number | null;
  setOpenStep: (step: number) => void;
  getQuantity: (productId: string, variantId?: string) => number;
  getActiveVariantId: (product: Product) => string | undefined;
  setQuantity: (productId: string, variantId: string | undefined, qty: number) => void;
  setActiveVariant: (productId: string, variantId: string) => void;
  productTotalQty: (productId: string) => number;
  stepSelectedCount: (step: number) => number;
  totals: { subtotal: number; compareSubtotal: number; savings: number; itemCount: number };
  lineItemsByCategory: Record<string, Array<{ product: Product; variantId?: string; qty: number }>>;
  saveForLater: () => void;
  savedAt: string | null;
}

export const SystemContext = createContext<SystemContextValue | null>(null);
