'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  MapPin,
  Ruler,
  Layers as LayersIcon,
  Pause,
  Settings2,
  Satellite,
  Bell,
  CalendarClock,
} from 'lucide-react';
import { Topbar } from '@/components/layout/topbar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { MapCanvas } from '@/components/map/map-canvas';
import { LayerToggle } from '@/components/map/layer-toggle';
import { Timeline } from '@/components/shared/timeline';
import { StatusBadge } from '@/components/shared/status-badge';
import { SegmentBadge } from '@/components/shared/segment-badge';
import { AiSummaryCard } from '@/components/shared/ai-summary-card';
import { getArea, eventsForArea } from '@/lib/mock-data';
import { summaryFor } from '@/lib/ai-summary';
import type { LayerKey } from '@/lib/types';
import { timeAgo } from '@/lib/utils';

export default function AreaDetailPage({ params }: { params: { id: string } }) {
  const area = getArea(params.id);
  const [active, setActive] = useState<LayerKey[]>(area?.layers ?? []);
  const [satellite, setSatellite] = useState(false);

  const allEvents = useMemo(() => (area ? eventsForArea(area.id) : []), [area]);
  const events = useMemo(
    () => allEvents.filter((e) => active.includes(e.layer)),
    [allEvents, active]
  );

  if (!area) {
    return (
      <>
        <Topbar title="Area not found" />
        <main className="p-6 pt-16 lg:pt-6">
          <Card className="p-10 text-center">
            <p className="text-muted-foreground">
              This watch area doesn’t exist.
            </p>
            <Link href="/dashboard" className="mt-4 inline-block">
              <Button variant="outline">Back to dashboard</Button>
            </Link>
          </Card>
        </main>
      </>
    );
  }

  const summary = summaryFor(area.id);
  const toggle = (k: LayerKey) =>
    setActive((p) => (p.includes(k) ? p.filter((x) => x !== k) : [...p, k]));

  return (
    <>
      <Topbar title={area.name} />

      <main className="space-y-6 p-4 pt-16 md:p-6 lg:pt-6">
        <div>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-4" /> Back to dashboard
          </Link>
          <div className="mt-3 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-semibold tracking-tight">
                  {area.name}
                </h1>
                <StatusBadge status={area.status} />
                <SegmentBadge segment={area.segment} />
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <MapPin className="size-3.5" /> {area.location}
                </span>
                <span className="flex items-center gap-1.5">
                  <Ruler className="size-3.5" /> {area.areaKm2} km²
                </span>
                <span className="flex items-center gap-1.5">
                  <CalendarClock className="size-3.5" /> Updated{' '}
                  {timeAgo(area.lastChangeAt)}
                </span>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Pause className="size-4" /> Pause
              </Button>
              <Link href="/settings/alerts">
                <Button size="sm">
                  <Settings2 className="size-4" /> Alert settings
                </Button>
              </Link>
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Map + layers */}
          <div className="lg:col-span-2">
            <Card className="overflow-hidden p-0">
              <div className="flex items-center justify-between border-b px-4 py-2.5">
                <p className="flex items-center gap-2 text-sm font-medium">
                  <LayersIcon className="size-4 text-muted-foreground" />
                  Map
                </p>
                <label className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Satellite className="size-4" /> Satellite
                  <Switch checked={satellite} onCheckedChange={setSatellite} />
                </label>
              </div>
              <div className="relative">
                <MapCanvas
                  center={area.center}
                  polygon={area.polygon}
                  satellite={satellite}
                  label={area.name}
                  className="h-[460px] w-full"
                />
                <div className="pointer-events-none absolute right-3 top-3 hidden md:block">
                  <div className="pointer-events-auto">
                    <LayerToggle
                      active={active}
                      onToggle={toggle}
                      variant="overlay"
                    />
                  </div>
                </div>
              </div>
              {/* Mobile layer toggles */}
              <div className="border-t p-3 md:hidden">
                <LayerToggle active={active} onToggle={toggle} />
              </div>
            </Card>
          </div>

          {/* Right column */}
          <div className="space-y-6">
            {summary && <AiSummaryCard summary={summary} />}

            <Card>
              <CardContent className="grid grid-cols-2 gap-4 pt-5">
                <Metric
                  label="Open alerts"
                  value={area.openAlerts}
                  icon={Bell}
                  danger={area.openAlerts > 0}
                />
                <Metric
                  label="Alerts (30d)"
                  value={area.alertsLast30d}
                  icon={CalendarClock}
                />
                <Metric
                  label="Layers"
                  value={area.layers.length}
                  icon={LayersIcon}
                />
                <Metric label="Owner" value={area.owner} icon={MapPin} small />
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Timeline */}
        <Card>
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <CardTitle className="text-base">Change timeline</CardTitle>
            <span className="text-sm text-muted-foreground">
              {events.length} of {allEvents.length} events
            </span>
          </CardHeader>
          <CardContent>
            <Timeline events={events} />
          </CardContent>
        </Card>
      </main>
    </>
  );
}

function Metric({
  label,
  value,
  icon: Icon,
  danger,
  small,
}: {
  label: string;
  value: string | number;
  icon: typeof Bell;
  danger?: boolean;
  small?: boolean;
}) {
  return (
    <div>
      <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <Icon className="size-3.5" /> {label}
      </p>
      <p
        className={
          (small ? 'text-sm ' : 'text-xl ') +
          'mt-1 font-semibold tracking-tight ' +
          (danger ? 'text-destructive' : '')
        }
      >
        {value}
      </p>
    </div>
  );
}
