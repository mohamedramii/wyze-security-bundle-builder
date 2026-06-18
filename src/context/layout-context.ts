import { createContext } from 'react';

export type LayoutMode = 'vertical' | 'horizontal';

export interface LayoutContextValue {
  layoutMode: LayoutMode;
  isHorizontal: boolean;
  toggleLayoutMode: () => void;
}

export const LayoutContext = createContext<LayoutContextValue | null>(null);
