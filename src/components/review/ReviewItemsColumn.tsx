import {
  PlanSection,
  ReviewHeading,
  ReviewSection,
  ShippingLine,
} from './ReviewParts';
import type { ReviewCategory, ReviewGroups } from './types';

const CATEGORY_ORDER: Array<{ key: ReviewCategory; label: string }> = [
  { key: 'camera', label: 'Cameras' },
  { key: 'sensor', label: 'Sensors' },
  { key: 'accessory', label: 'Accessories' },
];

interface ReviewItemsColumnProps {
  lineItemsByCategory: ReviewGroups;
  isHorizontal: boolean;
  hasAnyItems: boolean;
}

export function ReviewItemsColumn({
  lineItemsByCategory,
  isHorizontal,
  hasAnyItems,
}: ReviewItemsColumnProps) {
  const planItem = lineItemsByCategory.plan?.[0];

  return (
    <div className={`flex flex-col gap-[10px] ${isHorizontal ? 'lg:w-[465px] lg:flex-none' : ''}`}>
      <ReviewHeading />

      <div className="flex flex-col gap-[10px]">
        {hasAnyItems ? (
          CATEGORY_ORDER.map(({ key, label }) => (
            <ReviewSection key={key} label={label} items={lineItemsByCategory[key] ?? []} />
          ))
        ) : (
          <p className="border-t border-wyze-border pt-[15px] text-sm text-wyze-muted">
            Your selections will show up here as you build your system.
          </p>
        )}

        {planItem && <PlanSection item={planItem} />}

        <ShippingLine />
      </div>
    </div>
  );
}
