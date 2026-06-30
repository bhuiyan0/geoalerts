import Link from 'next/link';
import { MapPin, Bell, Maximize2, ArrowRight } from 'lucide-react';
import { Card } from '@/components/ui/card';
import type { WatchArea } from '@/lib/types';
import { timeAgo } from '@/lib/utils';
import { StatusBadge } from './status-badge';
import { SegmentBadge } from './segment-badge';
import { LayerIcon } from './layer-badge';

export function AreaCard({ area }: { area: WatchArea }) {
  return (
    <Link href={`/areas/${area.id}`} className="group block">
      <Card className="h-full p-5 transition-all hover:border-primary/40 hover:shadow-md">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="truncate font-semibold tracking-tight group-hover:text-primary">
              {area.name}
            </h3>
            <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="size-3.5" />
              {area.location}
            </p>
          </div>
          <StatusBadge status={area.status} />
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <SegmentBadge segment={area.segment} />
          <span className="text-xs text-muted-foreground">
            {area.areaKm2} km²
          </span>
        </div>

        <div className="mt-4 flex items-center gap-1.5">
          {area.layers.map((l) => (
            <span
              key={l}
              className="flex size-7 items-center justify-center rounded-md border bg-muted/40"
            >
              <LayerIcon layer={l} className="size-3.5" />
            </span>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between border-t pt-3 text-sm">
          <span className="flex items-center gap-1.5 text-muted-foreground">
            <Bell className="size-3.5" />
            {area.openAlerts > 0 ? (
              <span className="font-medium text-foreground">
                {area.openAlerts} open
              </span>
            ) : (
              'No open alerts'
            )}
          </span>
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <Maximize2 className="size-3" />
            {timeAgo(area.lastChangeAt)}
          </span>
        </div>
      </Card>
    </Link>
  );
}
