import { Minus, Plus } from 'lucide-react';

interface QuantityStepperProps {
  quantity: number;
  onChange: (next: number) => void;
  min?: number;
  size?: 'sm' | 'md';
  ariaLabel: string;
}

export function QuantityStepper({ quantity, onChange, min = 0, size = 'md', ariaLabel }: QuantityStepperProps) {
  const decrementDisabled = quantity <= min;
  const compact = size === 'sm';
  const dims = 'h-5 w-5';
  const text = compact ? 'text-sm' : 'text-base';
  const iconSize = compact ? 11 : 12;

  return (
    <div
      className={`${compact ? 'w-[72px]' : 'w-20'} inline-flex h-[35px] items-center justify-between rounded bg-transparent py-1`}
      role="group"
      aria-label={ariaLabel}
    >
      <button
        type="button"
        className={`${dims} flex items-center justify-center rounded border-2 border-[#E6EBF0] bg-white text-[#CED6DE] transition-colors enabled:hover:border-wyze-border enabled:hover:text-[#525963] disabled:cursor-not-allowed disabled:text-[#CED6DE]`}
        onClick={() => onChange(quantity - 1)}
        disabled={decrementDisabled}
        aria-label={`Decrease ${ariaLabel}`}
      >
        <Minus size={iconSize} strokeWidth={2.5} />
      </button>
      <span className={`${text} w-5 select-none text-center font-medium leading-5 text-wyze-ink`}>{quantity}</span>
      <button
        type="button"
        className={`${dims} flex items-center justify-center rounded border-2 border-[#F0F4F7] bg-[#F0F4F7] text-[#525963] transition-colors hover:border-wyze-border hover:text-wyze-purple`}
        onClick={() => onChange(quantity + 1)}
        aria-label={`Increase ${ariaLabel}`}
      >
        <Plus size={iconSize} strokeWidth={2.5} />
      </button>
    </div>
  );
}
