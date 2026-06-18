import { useCallback, useMemo, useState, type ReactNode } from 'react';
import { LayoutContext, type LayoutMode } from './layout-context';

export function LayoutProvider({ children }: { children: ReactNode }) {
  const [layoutMode, setLayoutMode] = useState<LayoutMode>('vertical');

  const toggleLayoutMode = useCallback(() => {
    setLayoutMode((current) => (current === 'vertical' ? 'horizontal' : 'vertical'));
  }, []);

  const value = useMemo(
    () => ({
      layoutMode,
      isHorizontal: layoutMode === 'horizontal',
      toggleLayoutMode,
    }),
    [layoutMode, toggleLayoutMode]
  );

  return <LayoutContext.Provider value={value}>{children}</LayoutContext.Provider>;
}
