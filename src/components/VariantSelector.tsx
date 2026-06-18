import type { Variant } from '../types';

interface VariantSelectorProps {
  variants: Variant[];
  activeId: string;
  onSelect: (variantId: string) => void;
  compact?: boolean;
}

export function VariantSelector({ variants, activeId, onSelect, compact = false }: VariantSelectorProps) {
  return (
    <div className="flex min-h-[26px] flex-wrap items-end gap-1.5" role="radiogroup" aria-label="Color">
      {variants.map((variant) => {
        const isActive = variant.id === activeId;
        return (
          <button
            key={variant.id}
            type="button"
            role="radio"
            aria-checked={isActive}
            onClick={() => onSelect(variant.id)}
            className={`flex items-center justify-center rounded-[2px] border font-medium leading-none tracking-[0.06em] text-[#1F1F1F] transition-colors ${
              compact ? 'h-[20px] w-[51px] px-1 text-[9px]' : 'h-[26px] w-[65px] px-[7px] text-[10px]'
            } ${
              isActive ? 'border-wyze-green bg-[#1DF0BB0A]' : 'border-[#CCCCCC] bg-white hover:border-wyze-purple'
            }`}
          >
            <img
              src={variant.image}
              alt=""
              className={`${compact ? 'h-4 w-4' : 'h-[22px] w-[22px]'} rounded-[4px] object-contain`}
              aria-hidden
            />
            {variant.label}
          </button>
        );
      })}
    </div>
  );
}
