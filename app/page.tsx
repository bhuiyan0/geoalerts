import Link from 'next/link';
import {
  Globe2,
  ArrowRight,
  MapPinned,
  Bell,
  Sparkles,
  Building2,
  Sun,
  RadioTower,
  Landmark,
  Home,
  Check,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { LAYER_LIST } from '@/lib/mock-data';
import { LayerIcon } from '@/components/shared/layer-badge';

const SEGMENTS = [
  {
    icon: Building2,
    label: 'Construction',
    copy: 'Track permits and site change next to your projects.',
  },
  {
    icon: Home,
    label: 'Real Estate',
    copy: 'Spot development and neighborhood shifts early.',
  },
  {
    icon: Sun,
    label: 'Solar',
    copy: 'Monitor interconnection permits and site suitability.',
  },
  {
    icon: RadioTower,
    label: 'Telecom',
    copy: 'Watch road works and tower-siting activity.',
  },
  {
    icon: Landmark,
    label: 'Government',
    copy: 'Oversee floodplains, hazards, and infrastructure.',
  },
];

const STEPS = [
  {
    icon: MapPinned,
    title: 'Draw an area',
    copy: 'Sketch any polygon on the map — a parcel, corridor, or whole county.',
  },
  {
    icon: Bell,
    title: 'Pick what to watch',
    copy: 'Enable roads, buildings, permits, weather, flood, or satellite layers.',
  },
  {
    icon: Sparkles,
    title: 'Get AI-summarized alerts',
    copy: 'We detect changes and summarize what matters, where you work.',
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <header className="sticky top-0 z-30 border-b bg-background/80 backdrop-blur">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Globe2 className="size-5" />
            </span>
            <span className="text-lg font-semibold tracking-tight">
              GeoAlerts
            </span>
          </Link>
          <nav className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
            <a href="#how" className="hover:text-foreground">
              How it works
            </a>
            <a href="#layers" className="hover:text-foreground">
              Data layers
            </a>
            <a href="#segments" className="hover:text-foreground">
              Use cases
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/dashboard">
              <Button variant="ghost" size="sm">
                Sign in
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button size="sm">Open app</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_0%,hsl(var(--primary)/0.12),transparent)]" />
        <div className="container grid items-center gap-12 py-20 lg:grid-cols-2 lg:py-28">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
              <Sparkles className="size-3.5 text-primary" />
              AI-summarized geospatial monitoring
            </span>
            <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
              Know the moment the ground changes.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              Draw an area on a map and GeoAlerts watches it for you — new
              roads, buildings, permits, weather warnings, flood-risk revisions,
              and satellite-detected change. Get a clear, summarized alert the
              moment something happens.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/areas/new">
                <Button size="lg">
                  Create a watch area <ArrowRight className="size-4" />
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button size="lg" variant="outline">
                  View live dashboard
                </Button>
              </Link>
            </div>
            <p className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Check className="size-4 text-success" /> No credit card
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="size-4 text-success" /> Public open data
              </span>
            </p>
          </div>

          {/* Hero visual */}
          <Card className="overflow-hidden p-0 shadow-xl">
            <div className="relative h-[360px] bg-[radial-gradient(circle_at_30%_20%,hsl(var(--primary)/0.12),transparent_60%)]">
              <svg className="absolute inset-0 h-full w-full" aria-hidden>
                <defs>
                  <pattern
                    id="hgrid"
                    width="36"
                    height="36"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 36 0 L 0 0 0 36"
                      fill="none"
                      stroke="hsl(var(--border))"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#hgrid)" />
              </svg>
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute inset-0 h-full w-full p-12"
              >
                <polygon
                  points="10,20 75,12 88,60 40,85 8,62"
                  fill="hsl(var(--primary)/0.15)"
                  stroke="hsl(var(--primary))"
                  strokeWidth="0.7"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              <div className="absolute right-4 top-4 w-52 rounded-lg border bg-background/95 p-3 shadow-lg backdrop-blur">
                <div className="flex items-center gap-2 text-xs font-semibold">
                  <Sparkles className="size-3.5 text-primary" /> AI Summary
                </div>
                <p className="mt-1.5 text-xs text-muted-foreground">
                  New 38-story permit filed next to your site; lane closure on
                  11th Ave through Jul 6.
                </p>
              </div>
              <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-lg border bg-background/95 px-3 py-2 text-xs shadow-lg backdrop-blur">
                <span className="flex size-2 rounded-full bg-success animate-pulse-ring" />
                <span className="font-medium">Monitoring · 6 layers</span>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="border-t bg-muted/30 py-20">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight">How it works</h2>
            <p className="mt-3 text-muted-foreground">
              From map to monitored in under a minute.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <Card key={s.title} className="p-6">
                <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <s.icon className="size-5" />
                </div>
                <p className="mt-4 text-xs font-semibold text-muted-foreground">
                  STEP {i + 1}
                </p>
                <h3 className="mt-1 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.copy}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Data layers */}
      <section id="layers" className="py-20">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight">
              Six data layers, one alert feed
            </h2>
            <p className="mt-3 text-muted-foreground">
              Mix and match the public sources that matter for your area.
            </p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {LAYER_LIST.map((l) => (
              <Card key={l.key} className="p-5">
                <div className="flex items-center gap-3">
                  <span className="flex size-9 items-center justify-center rounded-lg border bg-muted/40">
                    <LayerIcon layer={l.key} className="size-4" />
                  </span>
                  <h3 className="font-semibold">{l.label}</h3>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">
                  {l.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Segments */}
      <section id="segments" className="border-t bg-muted/30 py-20">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight">
              Built for teams on the ground
            </h2>
            <p className="mt-3 text-muted-foreground">
              Construction, real estate, solar, telecom, and government teams
              rely on GeoAlerts.
            </p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {SEGMENTS.map((s) => (
              <Card key={s.label} className="p-5">
                <s.icon className="size-6 text-primary" />
                <h3 className="mt-3 font-semibold">{s.label}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{s.copy}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container">
          <Card className="overflow-hidden bg-primary p-10 text-center text-primary-foreground sm:p-16">
            <h2 className="text-3xl font-bold tracking-tight">
              Start watching your first area today
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-primary-foreground/80">
              Draw a polygon, choose your layers, and let GeoAlerts do the
              monitoring.
            </p>
            <Link href="/areas/new" className="mt-8 inline-block">
              <Button size="lg" variant="secondary">
                Create a watch area <ArrowRight className="size-4" />
              </Button>
            </Link>
          </Card>
        </div>
      </section>

      <footer className="border-t py-10">
        <div className="container flex flex-col items-center justify-between gap-4 text-sm text-muted-foreground sm:flex-row">
          <div className="flex items-center gap-2">
            <Globe2 className="size-4" /> GeoAlerts — prototype
          </div>
          <p>Mock data · for demonstration only</p>
        </div>
      </footer>
    </div>
  );
}
