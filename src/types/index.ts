export type Category = 'camera' | 'plan' | 'sensor' | 'accessory';

export interface Variant {
  id: string;
  label: string;
  swatch: string; // hex color for the small swatch
  image: string; // image path for this variant
}

export interface Product {
  id: string;
  category: Category;
  step: 1 | 2 | 3 | 4;
  title: string;
  description: string;
  learnMoreUrl?: string;
  image: string; // default/fallback image (used when no variants)
  variants?: Variant[];
  price: number;
  compareAtPrice?: number;
  /** Manually authored badge text, e.g. "Most popular". Discount badges are derived automatically. */
  badge?: string;
  /**
   * Plan-style products are mutually exclusive within their category:
   * selecting one (qty 1) automatically zeroes out the others, and the
   * active plan can't be decremented below 1 (it can only be replaced).
   */
  singleSelectGroup?: boolean;
  billingSuffix?: string; // e.g. "/mo" for subscription style pricing
}

export interface StepConfig {
  step: 1 | 2 | 3 | 4;
  title: string;
  icon: 'camera' | 'shield' | 'sensor' | 'extra';
}

/** quantity keyed by `${productId}::${variantId | 'base'}` */
export type SelectionMap = Record<string, number>;

/** currently active/displayed variant per product id (drives the card's stepper + image) */
export type ActiveVariantMap = Record<string, string>;

export interface PersistedState {
  selections: SelectionMap;
  activeVariants: ActiveVariantMap;
  savedAt: string;
}
