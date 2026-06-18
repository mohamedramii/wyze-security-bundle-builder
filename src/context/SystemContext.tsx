import {
  useCallback,
  useMemo,
  useReducer,
  useState,
  type ReactNode,
} from 'react';
import data from '../data/products.json';
import type { ActiveVariantMap, PersistedState, Product, SelectionMap, StepConfig } from '../types';
import { BASE_VARIANT, selectionKey } from '../lib/format';
import { SystemContext, type SystemContextValue } from './system-context';

const PRODUCTS = data.products as Product[];
const STEPS = data.steps as StepConfig[];
const STORAGE_KEY = 'bundle-builder:saved-system:v1';

const productsById: Record<string, Product> = Object.fromEntries(
  PRODUCTS.map((p) => [p.id, p])
);

interface State {
  selections: SelectionMap;
  activeVariants: ActiveVariantMap;
}

type Action =
  | { type: 'SET_QTY'; productId: string; variantId?: string; qty: number }
  | { type: 'SET_ACTIVE_VARIANT'; productId: string; variantId: string }
  | { type: 'LOAD_STATE'; state: State };

function buildInitialState(): State {
  const saved = readSavedState();
  if (saved) return { selections: saved.selections, activeVariants: saved.activeVariants };
  return {
    selections: { ...(data.seed.selections as SelectionMap) },
    activeVariants: { ...(data.seed.activeVariants as ActiveVariantMap) },
  };
}

function readSavedState(): PersistedState | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as PersistedState;
  } catch {
    return null;
  }
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'LOAD_STATE':
      return action.state;

    case 'SET_ACTIVE_VARIANT':
      return {
        ...state,
        activeVariants: { ...state.activeVariants, [action.productId]: action.variantId },
      };

    case 'SET_QTY': {
      const product = productsById[action.productId];
      if (!product) return state;
      const qty = Math.max(0, action.qty);
      const key = selectionKey(action.productId, action.variantId);
      const nextSelections = { ...state.selections };

      if (product.singleSelectGroup) {
        // Mutually exclusive within the category: choosing this one (qty 1)
        // zeroes out every other product in the same category/group.
        if (qty <= 0) return state; // switching, not zeroing, is how plans change
        for (const p of PRODUCTS) {
          if (p.category === product.category && p.singleSelectGroup) {
            delete nextSelections[selectionKey(p.id)];
          }
        }
        nextSelections[key] = 1;
        return { ...state, selections: nextSelections };
      }

      if (qty === 0) {
        delete nextSelections[key];
      } else {
        nextSelections[key] = qty;
      }
      return { ...state, selections: nextSelections };
    }

    default:
      return state;
  }
}

export function SystemProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, buildInitialState);
  const [openStep, setOpenStepState] = useState<number | null>(() =>
    window.matchMedia('(max-width: 767px)').matches ? null : 1
  );
  const [savedAt, setSavedAt] = useState<string | null>(() => readSavedState()?.savedAt ?? null);

  const setOpenStep = useCallback((step: number) => {
    setOpenStepState((current) => (current === step ? null : step));
  }, []);

  const getQuantity = useCallback(
    (productId: string, variantId?: string) => state.selections[selectionKey(productId, variantId)] ?? 0,
    [state.selections]
  );

  const getActiveVariantId = useCallback(
    (product: Product) => {
      if (!product.variants?.length) return undefined;
      return state.activeVariants[product.id] ?? product.variants[0].id;
    },
    [state.activeVariants]
  );

  const setQuantity = useCallback((productId: string, variantId: string | undefined, qty: number) => {
    dispatch({ type: 'SET_QTY', productId, variantId, qty });
  }, []);

  const setActiveVariant = useCallback((productId: string, variantId: string) => {
    dispatch({ type: 'SET_ACTIVE_VARIANT', productId, variantId });
  }, []);

  const productTotalQty = useCallback(
    (productId: string) => {
      const product = productsById[productId];
      if (!product) return 0;
      if (!product.variants?.length) return getQuantity(productId, BASE_VARIANT);
      return product.variants.reduce((sum, v) => sum + getQuantity(productId, v.id), 0);
    },
    [getQuantity]
  );

  const stepSelectedCount = useCallback(
    (step: number) => PRODUCTS.filter((p) => p.step === step && productTotalQty(p.id) > 0).length,
    [productTotalQty]
  );

  const lineItemsByCategory = useMemo(() => {
    const groups: Record<string, Array<{ product: Product; variantId?: string; qty: number }>> = {
      camera: [],
      plan: [],
      sensor: [],
      accessory: [],
    };
    for (const product of PRODUCTS) {
      if (product.variants?.length) {
        for (const variant of product.variants) {
          const qty = getQuantity(product.id, variant.id);
          if (qty > 0) groups[product.category].push({ product, variantId: variant.id, qty });
        }
      } else {
        const qty = getQuantity(product.id, BASE_VARIANT);
        if (qty > 0) groups[product.category].push({ product, qty });
      }
    }
    return groups;
  }, [getQuantity]);

  const totals = useMemo(() => {
    let subtotal = 0;
    let compareSubtotal = 0;
    let itemCount = 0;
    for (const group of Object.values(lineItemsByCategory)) {
      for (const { product, qty } of group) {
        subtotal += product.price * qty;
        compareSubtotal += (product.compareAtPrice ?? product.price) * qty;
        itemCount += qty;
      }
    }
    return { subtotal, compareSubtotal, savings: Math.max(0, compareSubtotal - subtotal), itemCount };
  }, [lineItemsByCategory]);

  const saveForLater = useCallback(() => {
    const payload: PersistedState = {
      selections: state.selections,
      activeVariants: state.activeVariants,
      savedAt: new Date().toISOString(),
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    setSavedAt(payload.savedAt);
  }, [state.selections, state.activeVariants]);

  const value: SystemContextValue = {
    products: PRODUCTS,
    steps: STEPS,
    selections: state.selections,
    openStep,
    setOpenStep,
    getQuantity,
    getActiveVariantId,
    setQuantity,
    setActiveVariant,
    productTotalQty,
    stepSelectedCount,
    totals,
    lineItemsByCategory,
    saveForLater,
    savedAt,
  };

  return <SystemContext.Provider value={value}>{children}</SystemContext.Provider>;
}
