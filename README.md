# GeoAlerts — Frontend Prototype

GeoAlerts lets users draw an area on a map and monitor public geospatial data
changes: roads, buildings, weather alerts, permits, flood risks, and satellite
change detection. This repo is a **frontend-only prototype** with mock data and
no backend (NestJS + PostGIS planned for later).

## Stack

- **Next.js 14** (App Router) + **TypeScript** (strict)
- **Tailwind CSS** + a small **shadcn/ui**-style component kit (Radix-free)
- **MapLibre GL** for maps and **`@mapbox/mapbox-gl-draw`** for polygon drawing
- **lucide-react** icons, **class-variance-authority** for component variants
- Mock data only — no backend

## Getting started

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

> **No map token required.** The app uses public MapLibre-compatible style
> endpoints (Carto Positron + OpenFreeMap). A fallback component renders a
> gridded SVG preview of the polygon when those are unreachable.

### Scripts

| Command            | Description                                |
| ------------------ | ------------------------------------------ |
| `npm run dev`      | Start the Next.js dev server               |
| `npm run build`    | Production build                           |
| `npm run start`    | Run the production build                   |
| `npm run lint`     | ESLint via `next lint`                     |
| `npm run typecheck`| `tsc --noEmit`                             |

## Pages

| Route              | Page                                                            |
| ------------------ | --------------------------------------------------------------- |
| `/`                | Landing page                                                   |
| `/dashboard`       | Dashboard with watch areas, stats, and activity feed           |
| `/areas/new`       | Create watch area — map with polygon drawing UI                |
| `/areas/[id]`      | Area detail — map layers, AI summary, change timeline          |
| `/settings/alerts` | Alert rules and notification channels                          |

The `(app)` route group provides an authenticated app shell: a sidebar (with
quick links to the 5 most recent active areas) plus a topbar with search,
notifications, and avatar. The sidebar collapses into a drawer on mobile.

## Folder structure

```
app/
  layout.tsx            Root layout + Inter font + globals.css
  page.tsx              Landing page
  globals.css           Tailwind + design tokens (CSS variables)
  (app)/
    layout.tsx          App group layout (wraps children in AppShell)
    dashboard/page.tsx
    areas/new/page.tsx
    areas/[id]/page.tsx
    settings/alerts/page.tsx
components/
  ui/                   Reusable primitives — button, card, badge, input,
                        label, select, switch, separator
  layout/               Sidebar, topbar, responsive AppShell (mobile drawer)
  shared/               Domain components — area card, timeline, AI summary,
                        status/severity/segment badges, layer icons, stat card
  map/                  MapCanvas (read-only), PolygonDraw (editor),
                        LayerToggle (list + overlay), MapFallback (SVG)
lib/
  types.ts              Domain types — WatchArea, TimelineEvent, AlertRule, …
  mock-data.ts          Realistic Norwegian sample data across 5 segments,
                        plus lookup helpers (getArea, eventsForArea,
                        recentEvents, STATS)
  ai-summary.ts         Mock AI summaries per area (AiSummary + summaryFor)
  mapbox.ts             Map style URLs (Carto / OpenFreeMap) and a
                        polygonFeature GeoJSON helper
  utils.ts              cn(), compact(), timeAgo(), approxAreaKm2()
```

Path alias: `@/*` → repo root (configured in `tsconfig.json`).

## Sample data

`lib/mock-data.ts` ships 8 watch areas across the five target segments —

- **Construction** — Fjordbyen Fase 3 (Bjørvika), Ryfast tunnelinngang
- **Real estate** — Grünerløkka acquisition zone, Bryggen kvartal (paused)
- **Solar** — Fosen Vind — Parsell B (Åfjord, Trøndelag)
- **Telecom** — E6 Fiberkorridor Østfold, Trondheim tårnsiter (draft)
- **Government** — Alnaelva flomsonekart

Each area carries a polygon, enabled layers, alert counts, and ownership. The
mock event stream (`TIMELINE`) covers the same layers with realistic Norwegian
sources: PBE Oslo, Statens vegvesen, Kartverket, met.no, NVE, Statnett.

Layer catalog (`LAYERS`): `roads`, `buildings`, `weather`, `permits`, `flood`,
`satellite`.

## How alerts and AI summaries work here

- `lib/ai-summary.ts` exposes a `summaryFor(areaId)` helper backed by an
  `AI_SUMMARIES` map (headline, body, bullets, confidence, generatedAt). The
  area detail page renders it via `<AiSummaryCard />`.
- `lib/mock-data.ts` exposes `getArea`, `eventsForArea`, `recentEvents`, and
  `STATS` — these are the only data access points used by the UI.
- All alert/notification state on `/settings/alerts` is local React state; the
  "Save changes" buttons are intentionally non-functional in the prototype.

## Map behavior

- **`MapCanvas`** renders a read-only MapLibre map. When `satellite` is on, it
  switches to the OpenFreeMap satellite-style URL. It fits the bounds of the
  watch-area polygon and draws a translucent fill + outline.
- **`PolygonDraw`** mounts MapLibre + `mapbox-gl-draw` and emits the current
  ring via `onChange` whenever the user creates, edits, or deletes a polygon.
- **`MapFallback`** is a tiny client-side SVG component that visualises the
  polygon on a grid; it exists so every screen stays navigable even if the
  map cannot render.

## Notes

- Components are reusable and presentational; state is local React state.
- Fully responsive: sidebar collapses to a drawer on mobile.
- Designed in the spirit of Linear / Vercel — clean, map-focused, card-based.
