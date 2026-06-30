# GeoAlerts — Frontend Prototype

GeoAlerts lets users draw an area on a map and monitor public geospatial data
changes: roads, buildings, weather alerts, permits, flood risks, and satellite
change detection. This repo is a **frontend-only prototype** with mock data.

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** + a small **shadcn/ui**-style component kit
- **Mapbox GL** for maps and **mapbox-gl-draw** for polygon drawing
- Mock data only — no backend (NestJS + PostGIS planned for later)

## Getting started

```bash
npm install
cp .env.local.example .env.local   # then paste your Mapbox token
npm run dev
```

Open http://localhost:3000.

### Mapbox token

The map needs a free token from <https://account.mapbox.com/access-tokens/>.
Put it in `.env.local`:

```
NEXT_PUBLIC_MAPBOX_TOKEN=pk.your_token_here
```

Without a token the app still runs — maps render a styled fallback that draws
the watch-area polygon on a grid, so every page is fully navigable.

## Pages

| Route              | Page                                                  |
| ------------------ | ----------------------------------------------------- |
| `/`                | Landing page                                          |
| `/dashboard`       | Dashboard with watch areas, stats, and activity feed  |
| `/areas/new`       | Create watch area — map with polygon drawing UI       |
| `/areas/[id]`      | Area detail — map layers, AI summary, change timeline |
| `/settings/alerts` | Alert rules and notification channels                 |

## Folder structure

```
app/
  layout.tsx            Root layout + fonts
  page.tsx              Landing page
  globals.css           Tailwind + design tokens
  (app)/                Authenticated app shell (sidebar + topbar)
    layout.tsx
    dashboard/
    areas/new/
    areas/[id]/
    settings/alerts/
components/
  ui/                   Reusable primitives (button, card, badge, input, …)
  layout/               Sidebar, topbar, responsive app shell
  shared/               Domain components (area card, timeline, AI summary, badges)
  map/                  MapCanvas, PolygonDraw, LayerToggle, fallback
lib/
  types.ts              Domain types
  mock-data.ts          Realistic sample data across 5 segments
  ai-summary.ts         Mock AI summaries per area
  mapbox.ts             Token + GeoJSON helpers
  utils.ts              cn(), formatting, geo helpers
```

## Sample data

Mock watch areas span the five target segments — **construction** (Hudson Yards,
Permian well pad), **real estate** (River North, Seaport), **solar** (Mojave
array), **telecom** (I-85 fiber corridor, Front Range towers), and
**government** (Buffalo Bayou floodplain) — each with layers, alerts, a change
timeline, and an AI summary.

## Notes

- Components are reusable and presentational; state is local React state.
- Fully responsive: sidebar collapses to a drawer on mobile.
- Designed in the spirit of Linear / Vercel — clean, map-focused, card-based.
