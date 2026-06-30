'use client';

import { MapPin, KeyRound } from 'lucide-react';

/**
 * Rendered when no Mapbox token is configured. Draws the polygon on a
 * lightweight SVG grid so the prototype still shows the watch area.
 */
export function MapFallback({
  polygon,
  label,
  showHint = true,
}: {
  polygon?: [number, number][];
  label?: string;
  showHint?: boolean;
}) {
  const path = polygon && polygon.length > 2 ? toSvgPath(polygon) : null;

  return (
    <div className="relative h-full w-full overflow-hidden bg-[radial-gradient(circle_at_30%_20%,hsl(var(--primary)/0.08),transparent_60%)]">
      {/* grid */}
      <svg className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <pattern
            id="grid"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="hsl(var(--border))"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* polygon */}
      {path && (
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full p-[15%]"
        >
          <polygon
            points={path}
            fill="hsl(var(--primary)/0.15)"
            stroke="hsl(var(--primary))"
            strokeWidth="0.8"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      )}

      <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-md border bg-background/90 px-2 py-1 text-xs text-muted-foreground shadow-sm">
        <MapPin className="size-3.5 text-primary" />
        {label ?? 'Map preview'}
      </div>

      {showHint && (
        <div className="absolute bottom-3 left-1/2 flex max-w-[90%] -translate-x-1/2 items-center gap-2 rounded-lg border bg-background/95 px-3 py-2 text-xs text-muted-foreground shadow-sm">
          <KeyRound className="size-4 shrink-0 text-amber-500" />
          <span>
            Add{' '}
            <code className="rounded bg-muted px-1">
              NEXT_PUBLIC_MAPBOX_TOKEN
            </code>{' '}
            to <code className="rounded bg-muted px-1">.env.local</code> for the
            live map.
          </span>
        </div>
      )}
    </div>
  );
}

/** Normalize lon/lat ring into 0–100 SVG coordinate space. */
function toSvgPath(ring: [number, number][]): string {
  const lons = ring.map((c) => c[0]);
  const lats = ring.map((c) => c[1]);
  const minLon = Math.min(...lons);
  const maxLon = Math.max(...lons);
  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const w = maxLon - minLon || 1;
  const h = maxLat - minLat || 1;
  return ring
    .map(([lon, lat]) => {
      const x = ((lon - minLon) / w) * 100;
      const y = 100 - ((lat - minLat) / h) * 100; // flip Y
      return `${x.toFixed(2)},${y.toFixed(2)}`;
    })
    .join(' ');
}
