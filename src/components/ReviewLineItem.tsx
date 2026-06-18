import { QuantityStepper } from './QuantityStepper';
import { useSystem } from '../context/useSystem';
import { formatPrice } from '../lib/format';
import type { Product } from '../types';

interface ReviewLineItemProps {
  product: Product;
  variantId?: string;
  qty: number;
  readonlyItem?: boolean;
  emphasis?: boolean;
}

export function ReviewLineItem({ product, variantId, qty, readonlyItem = false, emphasis = false }: ReviewLineItemProps) {
  const { setQuantity } = useSystem();
  const variant = product.variants?.find((v) => v.id === variantId);
  const image = variant?.image ?? product.image;
  const label = variant ? product.title : product.title;
  const minQty = product.singleSelectGroup ? 1 : 0;
  const linePrice = product.price * qty;
  const comparePrice = (product.compareAtPrice ?? product.price) * qty;

  if (emphasis) {
    return (
      <div className="flex h-8 w-full flex-none items-start justify-between">
        <div className="flex h-[23.7px] w-[132px] flex-none items-center gap-[3px]">
          <img src={image} alt="" aria-hidden="true" className="h-[23.7px] w-5 flex-none object-contain" />
          <span className="h-4 w-[109px] flex-none whitespace-nowrap text-base font-normal leading-none tracking-[-0.002em] text-black [font-family:'Gilroy-Bold','Gilroy',sans-serif]">
            Cam <span className="text-wyze-purple">Unlimited</span>
          </span>
        </div>

        <div className="flex h-8 w-[66px] flex-none flex-col items-end justify-center text-right tracking-[0.005em]">
          {comparePrice > linePrice && (
            <span className="flex h-4 w-[66px] items-center justify-end text-sm font-normal leading-4 text-wyze-muted line-through [font-family:'Gilroy-Medium','Gilroy',sans-serif]">
              {formatPrice(comparePrice)}
              {product.billingSuffix}
            </span>
          )}
          <span className="flex h-4 w-[60px] items-center justify-end text-sm font-normal leading-4 text-wyze-purple [font-family:'Gilroy-SemiBold','Gilroy',sans-serif]">
            {formatPrice(linePrice)}
            {product.billingSuffix}
          </span>
        </div>
      </div>
    );
  }

  const labelContent = (
    <div className="grid min-w-0 grid-cols-[41px_minmax(0,1fr)] items-center gap-3">
      <div className="h-[41px] w-[41px] shrink-0 overflow-hidden rounded-[5px] bg-white">
        <img src={image} alt={label} className="h-full w-full object-contain" />
      </div>
      <div className="min-w-0">
        <p className="line-clamp-2 text-sm font-medium leading-4 tracking-[0.005em] text-wyze-ink">
          {label}
        </p>
      </div>
    </div>
  );

  return (
    <div
      className={`grid min-h-[41px] items-center gap-3 ${
        readonlyItem
          ? 'grid-cols-[minmax(0,1fr)_58px] sm:grid-cols-[minmax(0,1fr)_66px]'
          : 'grid-cols-[minmax(0,1fr)_64px_48px] sm:grid-cols-[minmax(0,1fr)_72px_52px]'
      }`}
    >
      {labelContent}

      {!readonlyItem && (
        <QuantityStepper
          quantity={qty}
          min={minQty}
          size="sm"
          onChange={(next) => setQuantity(product.id, variantId, next)}
          ariaLabel={`${label} quantity in review`}
        />
      )}

      <div className="flex flex-col items-end text-right text-[13px] leading-4 tracking-[0.005em] sm:text-sm">
        {comparePrice > linePrice && (
          <span className="font-medium text-wyze-muted line-through">
            {formatPrice(comparePrice)}
            {product.billingSuffix}
          </span>
        )}
        <span className="font-semibold text-wyze-purple">
          {linePrice === 0 ? 'FREE' : `${formatPrice(linePrice)}${product.billingSuffix ?? ''}`}
        </span>
      </div>
    </div>
  );
}
