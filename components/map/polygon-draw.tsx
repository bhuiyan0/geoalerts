"use client";

import { useEffect, useRef } from "react";
import "maplibre-gl/dist/maplibre-gl.css";
import "@mapbox/mapbox-gl-draw/dist/mapbox-gl-draw.css";
import { MAP_STYLE } from "@/lib/mapbox";

interface PolygonDrawProps {
  onChange: (ring: [number, number][] | null) => void;
  className?: string;
}

const DRAW_COLOR = "#2563eb";

// Overrides mapbox-gl-draw's default red/black theme with the app's blue accent.
const DRAW_STYLES = [
  {
    id: "gl-draw-polygon-fill",
    type: "fill",
    filter: ["all", ["==", "$type", "Polygon"]],
    paint: { "fill-color": DRAW_COLOR, "fill-opacity": 0.5 },
  },
  {
    id: "gl-draw-polygon-stroke",
    type: "line",
    filter: ["all", ["==", "$type", "Polygon"]],
    layout: { "line-cap": "round", "line-join": "round" },
    paint: { "line-color": DRAW_COLOR, "line-width": 2 },
  },
  {
    id: "gl-draw-line",
    type: "line",
    filter: ["all", ["==", "$type", "LineString"]],
    layout: { "line-cap": "round", "line-join": "round" },
    paint: { "line-color": DRAW_COLOR, "line-width": 2 },
  },
  {
    id: "gl-draw-polygon-and-line-vertex-halo-active",
    type: "circle",
    filter: ["all", ["==", "meta", "vertex"], ["==", "$type", "Point"]],
    paint: { "circle-radius": 6, "circle-color": "#fff" },
  },
  {
    id: "gl-draw-polygon-and-line-vertex-active",
    type: "circle",
    filter: ["all", ["==", "meta", "vertex"], ["==", "$type", "Point"]],
    paint: { "circle-radius": 4, "circle-color": DRAW_COLOR },
  },
  {
    id: "gl-draw-point-point-stroke",
    type: "circle",
    filter: ["all", ["==", "$type", "Point"], ["==", "meta", "feature"]],
    paint: { "circle-radius": 6, "circle-color": "#fff" },
  },
  {
    id: "gl-draw-point",
    type: "circle",
    filter: ["all", ["==", "$type", "Point"], ["==", "meta", "feature"]],
    paint: { "circle-radius": 4, "circle-color": DRAW_COLOR },
  },
];

export function PolygonDraw({ onChange, className }: PolygonDrawProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);
  const drawRef = useRef<any>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    let cancelled = false;

    (async () => {
      const maplibregl = (await import("maplibre-gl")).default;
      const MapboxDraw = (await import("@mapbox/mapbox-gl-draw")).default;
      if (cancelled || !containerRef.current) return;

      const map = new maplibregl.Map({
        container: containerRef.current,
        style: MAP_STYLE,
        center: [10.752, 59.913],
        zoom: 13,
        attributionControl: false,
      });
      mapRef.current = map;
      // Navigation control on the top-left, polygon-draw control on the top-right
      // so the two toolbars don't overlap. See corresponding CSS that pins the
      // draw-button cursor and gives it a visible hover affordance.
      map.addControl(
        new maplibregl.NavigationControl({ showCompass: false }),
        "top-left",
      );

      // MapboxDraw reaches into the map at construction time and assumes the
      // style/canvas are ready. maplibre-gl v5 + @mapbox/mapbox-gl-draw v1.x
      // is fragile if we attach before "load" — clicks get silently dropped
      // and draw.create never fires. Wait for the load event.
      map.on("load", () => {
        const draw = new MapboxDraw({
          displayControlsDefault: false,
          controls: { polygon: true, trash: true },
          defaultMode: "draw_polygon",
          styles: DRAW_STYLES,
        });
        drawRef.current = draw;
        // Place on top-right per current design preference (the nav control is
        // on top-left when present; here the nav control shares the corner).
        map.addControl(draw as any, "top-right");

        const sync = () => {
          const data = draw.getAll();
          const feat = data.features[0];
          if (feat && feat.geometry.type === "Polygon") {
            onChange(feat.geometry.coordinates[0] as [number, number][]);
          } else {
            onChange(null);
          }
        };
        map.on("draw.create", sync);
        map.on("draw.update", sync);
        map.on("draw.delete", () => onChange(null));
      });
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
