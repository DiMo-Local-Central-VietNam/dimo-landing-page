import { Check } from 'lucide-react';

interface GoldSealBadgeProps {
  label?: string;
  compact?: boolean;
  className?: string;
}

export function GoldSealBadge({
  label = 'Verified by DiMo · Nov 2026',
  compact = false,
  className = '',
}: GoldSealBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-[var(--gold)]/45 bg-[var(--surface)]/90 px-3 py-1 text-xs font-semibold text-[var(--ink)] ${className}`}
    >
      <span
        aria-hidden="true"
        className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[var(--gold)] text-[#1E2A2F]"
      >
        <Check className="w-2.5 h-2.5 stroke-[3]" />
      </span>
      {!compact && <span>{label}</span>}
    </span>
  );
}
