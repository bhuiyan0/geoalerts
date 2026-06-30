import type { Segment } from '@/lib/types';
import { SEGMENTS } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

export function SegmentBadge({ segment }: { segment: Segment }) {
  const s = SEGMENTS[segment];
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        s.accent
      )}
    >
      {s.label}
    </span>
  );
}
