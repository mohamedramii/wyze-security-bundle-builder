import { ReviewLineItem } from '../ReviewLineItem';
import { formatPrice } from '../../lib/format';
import type { ReviewLine, ReviewTotals } from './types';

export function ReviewHeading() {
  return (
    <div className="flex flex-col gap-[5px]">
      <h2 className="text-[22px] font-semibold leading-none tracking-[0.027em] text-[#1F1F1F]">
        Your security system
      </h2>
      <p className="text-sm font-medium leading-[1.3] tracking-[0.043em] text-[#1F1F1F]/75">
        Review your personalized protection system designed to keep what matters most safe.
      </p>
    </div>
  );
}

interface ReviewSectionProps {
  label: string;
  items: ReviewLine[];
}

export function ReviewSection({ label, items }: ReviewSectionProps) {
  if (!items.length) return null;

  return (
    <section className="border-t border-wyze-border pt-[15px]">
      <p className="mb-2 text-xs uppercase leading-4 tracking-[0.03em] text-wyze-soft">{label}</p>
      <div className="flex flex-col gap-3">
        {items.map(({ product, variantId, qty }) => (
          <ReviewLineItem
            key={`${product.id}-${variantId ?? 'base'}`}
            product={product}
            variantId={variantId}
            qty={qty}
          />
        ))}
      </div>
    </section>
  );
}

export function PlanSection({ item }: { item: ReviewLine }) {
  return (
    <section className="border-t border-wyze-border pt-[15px]">
      <p className="mb-2 text-xs uppercase leading-4 tracking-[0.03em] text-wyze-soft">Plan</p>
      <ReviewLineItem
        product={item.product}
        variantId={item.variantId}
        qty={item.qty}
        readonlyItem
        emphasis
      />
    </section>
  );
}

export function ShippingLine() {
  return (
    <section className="border-t border-wyze-border pt-[15px]">
      <div className="grid min-h-[41px] grid-cols-[minmax(0,1fr)_66px] items-center gap-3">
        <div className="grid min-w-0 grid-cols-[41px_minmax(0,1fr)] items-center gap-3">
          <span className="flex h-[41px] w-[41px] items-center justify-center rounded-[5px] bg-white text-wyze-green">
            <img src="/icons/review/shipping.svg" alt="" aria-hidden="true" className="h-[29px] w-[29px]" />
          </span>
          <span className="text-sm font-medium leading-4 tracking-[0.005em] text-wyze-ink">
            Fast Shipping
          </span>
        </div>
        <span className="flex flex-col items-end text-sm leading-4 tracking-[0.005em]">
          <span className="font-medium text-wyze-muted line-through">$5.99</span>
          <span className="font-semibold text-wyze-purple">FREE</span>
        </span>
      </div>
    </section>
  );
}

interface GuaranteeBlockProps {
  totals: ReviewTotals;
  isHorizontal: boolean;
}

export function GuaranteeBlock({ totals, isHorizontal }: GuaranteeBlockProps) {
  return (
    <div
      className={`flex h-[78px] items-center justify-between gap-2 ${
        isHorizontal ? 'lg:h-[131px] lg:justify-start lg:gap-[25px]' : ''
      }`}
    >
      <img
        src="/products/review/satisfaction-badge.png"
        alt="100% Wyze satisfaction guarantee"
        className={`h-[78px] w-[78px] shrink-0 object-contain ${
          isHorizontal ? 'lg:h-[131px] lg:w-[131px]' : ''
        }`}
      />

      {isHorizontal && <GuaranteeCopy />}

      <MobilePriceStack totals={totals} isHorizontal={isHorizontal} />
    </div>
  );
}

function GuaranteeCopy() {
  return (
    <p className="hidden flex-1 text-[18px] font-medium leading-[1.1] tracking-[0.6px] text-[#1F1F1F] lg:block">
      <span className="font-semibold">30-day hassle-free returns</span>
      <br />
      <br />
      If you&apos;re not totally in love with the product, we will refund you 100%.
    </p>
  );
}

interface PriceProps {
  totals: ReviewTotals;
  isHorizontal?: boolean;
}

function MobilePriceStack({ totals, isHorizontal = false }: PriceProps) {
  return (
    <div
      className={`flex h-[78px] min-w-[145px] flex-col items-end justify-center gap-2 ${
        isHorizontal ? 'lg:hidden' : ''
      }`}
    >
      <FinancingBadge className="h-[18px] min-w-[128px] text-xs leading-none tracking-normal" />
      <PricePair totals={totals} compareClassName="text-lg leading-5" totalClassName="text-2xl" />
    </div>
  );
}

export function HorizontalPriceRow({ totals }: { totals: ReviewTotals }) {
  return (
    <div className="hidden h-8 items-center justify-between gap-[141px] lg:flex">
      <FinancingBadge className="h-[27px] w-[145px] text-[16px] leading-[19px] tracking-[-0.05em]" />
      <PricePair
        totals={totals}
        wrapperClassName="flex-1 justify-end"
        compareClassName="text-[22px] leading-5"
        totalClassName="text-[28px]"
      />
    </div>
  );
}

function FinancingBadge({ className = '' }: { className?: string }) {
  return (
    <span
      className={`flex items-center justify-center whitespace-nowrap rounded-[3px] bg-wyze-purple px-2 font-medium text-white ${className}`}
    >
      as low as $19.19/mo
    </span>
  );
}

interface PricePairProps {
  totals: ReviewTotals;
  wrapperClassName?: string;
  compareClassName?: string;
  totalClassName?: string;
}

function PricePair({
  totals,
  wrapperClassName = '',
  compareClassName = '',
  totalClassName = '',
}: PricePairProps) {
  return (
    <div className={`flex h-8 items-baseline gap-2 ${wrapperClassName}`}>
      {totals.savings > 0 && (
        <span
          className={`font-medium tracking-[0.0025em] text-wyze-muted line-through ${compareClassName}`}
        >
          {formatPrice(totals.compareSubtotal)}
        </span>
      )}
      <span
        className={`font-semibold leading-8 tracking-[-0.00125em] text-wyze-purple ${totalClassName}`}
      >
        {formatPrice(totals.subtotal)}
      </span>
    </div>
  );
}

interface CheckoutButtonProps {
  disabled: boolean;
  justCheckedOut: boolean;
  onCheckout: () => void;
}

export function CheckoutButton({ disabled, justCheckedOut, onCheckout }: CheckoutButtonProps) {
  return (
    <button
      type="button"
      onClick={onCheckout}
      disabled={disabled}
      className="flex h-12 w-full flex-none items-center justify-center gap-2 rounded bg-wyze-purple px-4 py-[13px] text-center text-[17px] font-bold leading-[22px] text-white transition-colors [font-family:'TT_Norms_Pro','Gilroy',system-ui,sans-serif] hover:bg-[#3d22b8] disabled:cursor-not-allowed disabled:bg-wyze-soft"
    >
      <span className="flex min-w-0 flex-1 items-center justify-center">
        {justCheckedOut ? "You're all set - this is a demo checkout" : 'Checkout'}
      </span>
    </button>
  );
}
