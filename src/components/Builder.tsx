import { AccordionStep } from './AccordionStep';
import { ProductCard } from './ProductCard';
import { useSystem } from '../context/useSystem';
import { useLayoutMode } from '../context/useLayoutMode';

export function Builder() {
  const { steps, products } = useSystem();
  const { isHorizontal } = useLayoutMode();

  return (
    <div className="flex flex-col gap-1 lg:gap-[13px]">
      {steps.map((step, index) => {
        const stepProducts = products.filter((p) => p.step === step.step);
        const nextStep = steps[index + 1];
        return (
          <AccordionStep
            key={step.step}
            config={step}
            totalSteps={steps.length}
            nextStepTitle={nextStep?.title}
          >
            {stepProducts.map((product, productIndex) => (
              <div
                key={product.id}
                className={
                  !isHorizontal && stepProducts.length % 2 === 1 && productIndex === stepProducts.length - 1
                    ? 'md:col-span-2 md:mx-auto md:w-[452px]'
                    : ''
                }
              >
                <ProductCard product={product} />
              </div>
            ))}
          </AccordionStep>
        );
      })}
    </div>
  );
}
