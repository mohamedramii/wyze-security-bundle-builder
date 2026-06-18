import { useContext } from 'react';
import { LayoutContext } from './layout-context';

export function useLayoutMode() {
  const context = useContext(LayoutContext);
  if (!context) {
    throw new Error('useLayoutMode must be used inside LayoutProvider');
  }
  return context;
}
