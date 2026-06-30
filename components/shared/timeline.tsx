import type { TimelineEvent } from '@/lib/types';
import { LAYERS } from '@/lib/mock-data';
import { timeAgo } from '@/lib/utils';
import { LayerIcon } from './layer-badge';
import { SeverityBadge } from './status-badge';

export function Timeline({ events }: { events: TimelineEvent[] }) {
  if (events.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-muted-foreground">
        No activity recorded yet.
      </p>
    );
  }

  return (
    <ol className="relative space-y-6 before:absolute before:left-[15px] before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-border">
      {events.map((e) => (
        <li key={e.id} className="relative flex gap-4">
          <span className="relative z-10 mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full border bg-background">
            <LayerIcon layer={e.layer} className="size-4" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-sm font-medium text-foreground">{e.title}</p>
              <SeverityBadge severity={e.severity} />
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{e.detail}</p>
            <div className="mt-1.5 flex items-center gap-2 text-xs text-muted-foreground">
              <span>{LAYERS[e.layer].label}</span>
              <span aria-hidden>·</span>
              <span>{e.source}</span>
              <span aria-hidden>·</span>
              <time dateTime={e.at}>{timeAgo(e.at)}</time>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
