import { cn } from '@/lib/utils';
import type { Severity, WatchStatus } from '@/lib/types';
import { SEVERITY_META } from '@/lib/mock-data';

const STATUS_META: Record<
  WatchStatus,
  { label: string; className: string; dot: string }
> = {
  active: {
    label: 'Active',
    className: 'bg-success/10 text-success border-success/20',
    dot: 'bg-success',
  },
  paused: {
    label: 'Paused',
    className: 'bg-amber-100 text-amber-700 border-amber-200',
    dot: 'bg-amber-500',
  },
  draft: {
    label: 'Draft',
    className: 'bg-slate-100 text-slate-600 border-slate-200',
    dot: 'bg-slate-400',
  },
};

export function StatusBadge({ status }: { status: WatchStatus }) {
  const m = STATUS_META[status];
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium',
        m.className
      )}
    >
      <span className={cn('size-1.5 rounded-full', m.dot)} />
      {m.label}
    </span>
  );
}

export function SeverityBadge({ severity }: { severity: Severity }) {
  const m = SEVERITY_META[severity];
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium',
        m.className
      )}
    >
      <span className={cn('size-1.5 rounded-full', m.dot)} />
      {m.label}
    </span>
  );
}
