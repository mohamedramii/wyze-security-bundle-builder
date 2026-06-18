export const BASE_VARIANT = 'base';

export function selectionKey(productId: string, variantId?: string): string {
  return `${productId}::${variantId ?? BASE_VARIANT}`;
}

export function parseSelectionKey(key: string): { productId: string; variantId: string } {
  const [productId, variantId] = key.split('::');
  return { productId, variantId };
}

const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

export function formatPrice(value: number): string {
  return currencyFormatter.format(value);
}

export function discountLabel(price: number, compareAtPrice?: number): string | null {
  if (!compareAtPrice || compareAtPrice <= price) return null;
  const pct = Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
  return `Save ${pct}%`;
}
