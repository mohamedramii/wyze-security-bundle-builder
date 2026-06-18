import { useState } from 'react';
import { useLayoutMode } from '../../context/useLayoutMode';
import { useSystem } from '../../context/useSystem';
import { ReviewItemsColumn } from './ReviewItemsColumn';
import { ReviewSummary } from './ReviewSummary';

export function ReviewPanel() {
  const { lineItemsByCategory, totals, saveForLater } = useSystem();
  const { isHorizontal } = useLayoutMode();
  const [justSaved, setJustSaved] = useState(false);
  const [justCheckedOut, setJustCheckedOut] = useState(false);

  const hasAnyItems = Object.values(lineItemsByCategory).some((group) => group.length > 0);

  function handleSave() {
    saveForLater();
    setJustSaved(true);
    window.setTimeout(() => setJustSaved(false), 2200);
  }

  function handleCheckout() {
    setJustCheckedOut(true);
    window.setTimeout(() => setJustCheckedOut(false), 2600);
  }

  return (
    <aside className="flex h-fit w-full flex-col rounded-none bg-wyze-blue pt-[15px] lg:rounded-[10px]">
      <p className="px-[15px] text-xs font-medium uppercase leading-none tracking-[0.16em] text-[#484848]">
        Review
      </p>

      <div
        className={`mx-auto mt-[5px] flex w-full flex-col gap-[10px] px-5 pb-[31px] pt-5 ${
          isHorizontal ? 'lg:max-w-none lg:flex-row lg:items-start lg:gap-9 lg:px-10' : 'max-w-[390px]'
        }`}
      >
        <ReviewItemsColumn
          lineItemsByCategory={lineItemsByCategory}
          isHorizontal={isHorizontal}
          hasAnyItems={hasAnyItems}
        />

        <ReviewSummary
          totals={totals}
          isHorizontal={isHorizontal}
          hasAnyItems={hasAnyItems}
          justSaved={justSaved}
          justCheckedOut={justCheckedOut}
          onSave={handleSave}
          onCheckout={handleCheckout}
        />
      </div>
    </aside>
  );
}
