export const MAP_STYLE =
  'https://basemaps.cartocdn.com/gl/positron-gl-style/style.json';
export const MAP_STYLE_SATELLITE =
  'https://tiles.openfreemap.org/styles/bright';

/** Build a closed GeoJSON polygon feature from a coordinate ring. */
export function polygonFeature(ring: [number, number][]) {
  const coords = [...ring];
  const first = coords[0];
  const last = coords[coords.length - 1];
  if (first && last && (first[0] !== last[0] || first[1] !== last[1])) {
    coords.push(first);
  }
  return {
    type: 'Feature' as const,
    properties: {},
    geometry: {
      type: 'Polygon' as const,
      coordinates: [coords],
    },
  };
}
