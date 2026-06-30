'use client';

import { useEffect, useRef } from 'react';
import 'maplibre-gl/dist/maplibre-gl.css';
import '@mapbox/mapbox-gl-draw/dist/mapbox-gl-draw.css';
import { MAP_STYLE } from '@/lib/mapbox';

interface PolygonDrawProps {
  onChange: (ring: [number, number][] | null) => void;
  className?: string;
}

export function PolygonDraw({ onChange, className }: PolygonDrawProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);
  const drawRef = useRef<any>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    let cancelled = false;

    (async () => {
      const maplibregl = (await import('maplibre-gl')).default;
      const MapboxDraw = (await import('@mapbox/mapbox-gl-draw')).default;
      if (cancelled || !containerRef.current) return;

      const map = new maplibregl.Map({
        container: containerRef.current,
        style: MAP_STYLE,
        center: [10.752, 59.913],
        zoom: 13,
        attributionControl: false,
      });
      mapRef.current = map;

      const draw = new MapboxDraw({
        displayControlsDefault: false,
        controls: { polygon: true, trash: true },
        defaultMode: 'draw_polygon',
      });
      drawRef.current = draw;
      map.addControl(draw as any, 'top-left');
      map.addControl(
        new maplibregl.NavigationControl({ showCompass: false }),
        'top-right'
      );

      const sync = () => {
        const data = draw.getAll();
        const feat = data.features[0];
        if (feat && feat.geometry.type === 'Polygon') {
          onChange(feat.geometry.coordinates[0] as [number, number][]);
        } else {
          onChange(null);
        }
      };
      map.on('draw.create', sync);
      map.on('draw.update', sync);
      map.on('draw.delete', () => onChange(null));
    })();

    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
      drawRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <div ref={containerRef} className={className} />;
}
