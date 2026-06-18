interface BadgeProps {
  label: string;
  tone?: 'discount' | 'highlight';
}

export function Badge({ label, tone = 'discount' }: BadgeProps) {
  const toneClasses =
    tone === 'discount'
      ? 'bg-wyze-purple text-white'
      : 'bg-wyze-purple text-white';
  return (
    <span className={`absolute left-2.75 top-2.75 z-10 flex h-4.75 min-w-16.25 items-center justify-center rounded-[10px] px-1.5 text-xs font-semibold leading-3.75 ${toneClasses}`}>
      {label}
    </span>
  );
}
