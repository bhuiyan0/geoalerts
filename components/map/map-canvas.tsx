'use client';

import { useEffect, useRef } from 'react';
import 'maplibre-gl/dist/maplibre-gl.css';
import { MAP_STYLE, MAP_STYLE_SATELLITE, polygonFeature } from '@/lib/mapbox';

interface MapCanvasProps {
  center: [number, number];
  zoom?: number;
  polygon?: [number, number][];
  satellite?: boolean;
  label?: string;
  className?: string;
}

export function MapCanvas({
  center,
  zoom = 13,
  polygon,
  satellite = false,
  label,
  className,
}: MapCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    let cancelled = false;

    (async () => {
      const maplibregl = (await import('maplibre-gl')).default;
      if (cancelled || !containerRef.current) return;

      const map = new maplibregl.Map({
        container: containerRef.current,
        style: satellite ? MAP_STYLE_SATELLITE : MAP_STYLE,
        center,
        zoom,
        attributionControl: false,
      });
      mapRef.current = map;
      map.addControl(
        new maplibregl.NavigationControl({ showCompass: false }),
        'top-right'
      );

      map.on('load', () => {
        if (polygon && polygon.length > 2) {
          map.addSource('watch-area', {
            type: 'geojson',
            data: polygonFeature(polygon),
          });
          map.addLayer({
            id: 'watch-fill',
            type: 'fill',
            source: 'watch-area',
            paint: { 'fill-color': '#2563eb', 'fill-opacity': 0.15 },
          });
          map.addLayer({
            id: 'watch-line',
            type: 'line',
            source: 'watch-area',
            paint: { 'line-color': '#2563eb', 'line-width': 2 },
          });
          const b = polygon.reduce(
            (acc, c) => acc.extend(c as [number, number]),
            new maplibregl.LngLatBounds(polygon[0], polygon[0])
          );
          map.fitBounds(b, { padding: 60, duration: 0 });
        }
      });
    })();

    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [satellite]);

  return <div ref={containerRef} className={className} />;
}
