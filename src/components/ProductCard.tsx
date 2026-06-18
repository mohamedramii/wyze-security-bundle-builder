import { Badge } from './Badge';
import { VariantSelector } from './VariantSelector';
import { QuantityStepper } from './QuantityStepper';
import { useSystem } from '../context/useSystem';
import { useLayoutMode } from '../context/useLayoutMode';
import { formatPrice, discountLabel } from '../lib/format';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { getQuantity, getActiveVariantId, setQuantity, setActiveVariant, productTotalQty } = useSystem();
  const { isHorizontal } = useLayoutMode();

  const activeVariantId = getActiveVariantId(product);
  const activeVariant = product.variants?.find((v) => v.id === activeVariantId);
  const quantity = getQuantity(product.id, activeVariantId);
  const isSelected = productTotalQty(product.id) > 0;
  const image = activeVariant?.image ?? product.image;
  const badgeLabel = product.badge ?? discountLabel(product.price, product.compareAtPrice);
  const minQty = product.singleSelectGroup && quantity === 1 ? 1 : 0;

  return (
    <div
      className={`relative flex min-h-[159px] flex-col gap-3 rounded-[10px] border-2 bg-white p-[11px] transition-colors sm:flex-row sm:items-center sm:gap-[19px] ${
        isHorizontal ? 'lg:min-h-[214px] lg:flex-col lg:items-stretch lg:gap-2 lg:p-[9px]' : ''
      } ${
        isSelected ? 'border-wyze-purple/70' : 'border-transparent'
      }`}
    >
      {badgeLabel && <Badge label={badgeLabel} tone={product.badge ? 'highlight' : 'discount'} />}

      <div
        className={`mx-auto flex h-[120px] w-[120px] shrink-0 items-center justify-center overflow-hidden rounded-[5px] bg-white sm:mx-0 sm:h-[137px] sm:w-[101px] ${
          isHorizontal ? 'lg:mx-auto lg:h-[91px] lg:w-full' : ''
        }`}
      >
        <img src={image} alt={product.title} className="h-full w-full object-contain" />
      </div>

      <div className={`flex min-h-[137px] min-w-0 flex-1 flex-col justify-between gap-[10px] ${isHorizontal ? 'lg:min-h-[96px] lg:gap-1.5' : ''}`}>
        <div className="min-w-0">
          <h3 className={`font-semibold leading-none tracking-[0.0375em] text-[#1F1F1F] ${isHorizontal ? 'text-sm lg:text-[16px]' : 'text-base'}`}>
            {product.title}
          </h3>
          <p className={`font-medium leading-[1.3] tracking-[0.05em] text-[#1F1F1F]/75 ${isHorizontal ? 'mt-1 text-[9px]' : 'mt-2 text-xs'}`}>
            {product.description}{' '}
            {product.learnMoreUrl && (
              <a href={product.learnMoreUrl} className="font-medium text-wyze-purple underline underline-offset-2">
                Learn More
              </a>
            )}
          </p>
          {product.learnMoreUrl && (
            <span className="sr-only">Learn More</span>
          )}
        </div>

        {product.variants && product.variants.length > 0 && activeVariantId && (
          <VariantSelector
            variants={product.variants}
            activeId={activeVariantId}
            onSelect={(variantId) => setActiveVariant(product.id, variantId)}
            compact={isHorizontal}
          />
        )}

        <div className="flex h-[35px] items-end gap-[10px]">
          <QuantityStepper
            quantity={quantity}
            min={minQty}
            size={isHorizontal ? 'sm' : 'md'}
            onChange={(next) => setQuantity(product.id, activeVariantId, next)}
            ariaLabel={`${product.title}${activeVariant ? ` ${activeVariant.label}` : ''} quantity`}
          />

          <div className="flex flex-1 flex-col items-end justify-center gap-[3px] self-stretch leading-none">
            {product.compareAtPrice && product.compareAtPrice > product.price && (
              <span className={`${isHorizontal ? 'text-[10px]' : 'text-base'} font-normal leading-none tracking-[0.0375em] text-[#D8392B] line-through`}>
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
            <span className={`${isHorizontal ? 'text-[10px]' : 'text-base'} font-normal leading-none tracking-[0.0375em] text-[#575757]`}>
              {formatPrice(product.price)}
              {product.billingSuffix && <span>{product.billingSuffix}</span>}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
