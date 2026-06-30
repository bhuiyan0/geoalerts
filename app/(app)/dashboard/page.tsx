import Link from 'next/link';
import { Plus, Layers, Bell, MapPinned, Activity } from 'lucide-react';
import { Topbar } from '@/components/layout/topbar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { StatCard } from '@/components/shared/stat-card';
import { AreaCard } from '@/components/shared/area-card';
import { Timeline } from '@/components/shared/timeline';
import { STATS, WATCH_AREAS, recentEvents } from '@/lib/mock-data';

export default function DashboardPage() {
  return (
    <>
      <Topbar
        title="Dashboard"
        action={
          <Link href="/areas/new">
            <Button size="sm">
              <Plus className="size-4" /> New area
            </Button>
          </Link>
        }
      />

      <main className="space-y-6 p-4 pt-16 md:p-6 lg:pt-6">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard
            label="Watch areas"
            value={STATS.totalAreas}
            icon={MapPinned}
            sub={`${STATS.activeAreas} active`}
          />
          <StatCard
            label="Open alerts"
            value={STATS.openAlerts}
            icon={Bell}
            tone="danger"
            sub="Across all areas"
          />
          <StatCard
            label="Alerts (30d)"
            value={STATS.alerts30d}
            icon={Activity}
            tone="warning"
            sub="+12% vs prior"
          />
          <StatCard
            label="Area monitored"
            value={`${STATS.areaKm2} km²`}
            icon={Layers}
            tone="success"
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Areas */}
          <section className="lg:col-span-2">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-lg font-semibold tracking-tight">
                Watch areas
              </h2>
              <span className="text-sm text-muted-foreground">
                {WATCH_AREAS.length} total
              </span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {WATCH_AREAS.map((a) => (
                <AreaCard key={a.id} area={a} />
              ))}
            </div>
          </section>

          {/* Activity feed */}
          <section>
            <Card>
              <CardHeader className="flex-row items-center justify-between space-y-0">
                <CardTitle className="text-base">Recent activity</CardTitle>
                <Activity className="size-4 text-muted-foreground" />
              </CardHeader>
              <CardContent className="max-h-[640px] overflow-y-auto scrollbar-thin">
                <Timeline events={recentEvents(8)} />
              </CardContent>
            </Card>
          </section>
        </div>
      </main>
    </>
  );
}
