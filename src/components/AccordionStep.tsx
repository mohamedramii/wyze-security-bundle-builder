import { ChevronDown, ChevronUp } from 'lucide-react';
import type { ReactNode } from 'react';
import { useSystem } from '../context/useSystem';
import { useLayoutMode } from '../context/useLayoutMode';
import type { StepConfig } from '../types';

const ICONS = {
  camera: '/icons/steps/cameras.svg',
  shield: '/icons/steps/plan.svg',
  sensor: '/icons/steps/sensors.svg',
  extra: '/icons/steps/protection.svg',
};

interface AccordionStepProps {
  config: StepConfig;
  totalSteps: number;
  nextStepTitle?: string;
  children: ReactNode;
}

export function AccordionStep({ config, totalSteps, nextStepTitle, children }: AccordionStepProps) {
  const { openStep, setOpenStep, stepSelectedCount } = useSystem();
  const { isHorizontal } = useLayoutMode();
  const isOpen = openStep === config.step;
  const selectedCount = stepSelectedCount(config.step);
  const iconSrc = ICONS[config.icon];

  return (
    <section
      className={`overflow-hidden bg-white transition-colors ${
        isOpen ? 'rounded-[10px] bg-wyze-blue' : ''
      }`}
    >
      <div className={`${isOpen ? 'px-[15px] pt-[15px]' : 'px-[15px] pt-0'}`}>
        <p
          className={`font-medium uppercase leading-none tracking-[1.6px] text-[#484848] ${
            isOpen ? 'text-[10px] lg:text-xs' : 'text-[10px]'
          }`}
        >
          Step {config.step} of {totalSteps}
        </p>
      </div>

      <button
        type="button"
        onClick={() => setOpenStep(config.step)}
        className={`flex w-full items-center justify-between gap-3 border-[#1F1F1F]/70 px-[15px] text-left ${
          isOpen ? 'mt-[5px] border-t pt-5' : 'mt-[5px] border-y py-5'
        }`}
        aria-expanded={isOpen}
      >
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <span className="flex h-[26px] w-[26px] shrink-0 items-center justify-center text-wyze-muted">
            <img src={iconSrc} alt="" aria-hidden="true" className="h-[26px] w-[26px]" />
          </span>
          <h2 className="min-w-0 flex-1 truncate text-[19px] font-semibold leading-none tracking-[-0.01em] text-wyze-ink lg:text-[22px]">
            {config.title}
          </h2>
        </div>

        <div className="flex shrink-0 items-center justify-end gap-1 text-sm font-medium leading-4 text-wyze-purple">
          {isOpen ? (
            <>
              <span>{selectedCount} selected</span>
              <ChevronUp size={12} fill="currentColor" strokeWidth={0} />
            </>
          ) : (
            <>
              <span>{selectedCount > 0 ? `${selectedCount} selected` : ''}</span>
              <ChevronDown size={12} fill="currentColor" strokeWidth={0} />
            </>
          )}
        </div>
      </button>

      {isOpen && (
        <div className="px-[15px] pb-5 pt-[15px]">
          <div className={`grid grid-cols-1 gap-[15px] ${isHorizontal ? 'lg:grid-cols-5' : 'md:grid-cols-2'}`}>
            {children}
          </div>

          {nextStepTitle && (
            <button
              type="button"
              onClick={() => setOpenStep(config.step + 1)}
              className="mx-auto mt-[15px] flex h-[39px] min-w-[242px] items-center justify-center rounded-[7px] border border-wyze-purple bg-transparent px-6 text-lg font-semibold leading-6 text-wyze-purple transition-colors hover:bg-wyze-purple hover:text-white"
            >
              Next: {nextStepTitle}
            </button>
          )}
        </div>
      )}
    </section>
  );
}
