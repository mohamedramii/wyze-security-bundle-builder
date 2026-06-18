import { formatPrice } from '../../lib/format';
import {
  CheckoutButton,
  GuaranteeBlock,
  HorizontalPriceRow,
} from './ReviewParts';
import type { ReviewTotals } from './types';

interface ReviewSummaryProps {
  totals: ReviewTotals;
  isHorizontal: boolean;
  hasAnyItems: boolean;
  justSaved: boolean;
  justCheckedOut: boolean;
  onSave: () => void;
  onCheckout: () => void;
}

export function ReviewSummary({
  totals,
  isHorizontal,
  hasAnyItems,
  justSaved,
  justCheckedOut,
  onSave,
  onCheckout,
}: ReviewSummaryProps) {
  return (
    <div className={`flex flex-col gap-2 ${isHorizontal ? 'lg:flex-1 lg:pt-[35px]' : ''}`}>
      <GuaranteeBlock totals={totals} isHorizontal={isHorizontal} />

      {isHorizontal && <HorizontalPriceRow totals={totals} />}

      {totals.savings > 0 && (
        <p className="pt-[10px] text-center text-xs font-semibold leading-none tracking-[-0.056px] text-wyze-green">
          Congrats! You&apos;re saving {formatPrice(totals.savings)} on your security bundle!
        </p>
      )}

      <CheckoutButton
        disabled={!hasAnyItems}
        justCheckedOut={justCheckedOut}
        onCheckout={onCheckout}
      />

      <button
        type="button"
        onClick={onSave}
        className="h-[17px] text-center text-sm italic leading-[1.2] tracking-[-0.016px] text-[#484848] underline"
      >
        {justSaved ? 'Saved' : 'Save my system for later'}
      </button>
    </div>
  );
}
