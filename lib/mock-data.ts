import type {
  AlertRule,
  Channel,
  DataLayer,
  LayerKey,
  NotificationSetting,
  Segment,
  Severity,
  TimelineEvent,
  WatchArea,
} from './types';

// ---------------------------------------------------------------------------
// Layer catalog
// ---------------------------------------------------------------------------

export const LAYERS: Record<LayerKey, DataLayer> = {
  roads: {
    key: 'roads',
    label: 'Roads & Transport',
    description:
      'New roads, closures, and right-of-way edits from Statens vegvesen & OSM feeds.',
    color: 'text-amber-500',
  },
  buildings: {
    key: 'buildings',
    label: 'Buildings',
    description:
      'Footprint additions, demolitions, and height changes from Kartverket.',
    color: 'text-violet-500',
  },
  weather: {
    key: 'weather',
    label: 'Weather Alerts',
    description:
      'Meteorologisk institutt warnings and Yr.no forecasts intersecting the area.',
    color: 'text-sky-500',
  },
  permits: {
    key: 'permits',
    label: 'Permits',
    description:
      'Building, zoning, and grid-interconnection permit filings from kommunale etater.',
    color: 'text-emerald-500',
  },
  flood: {
    key: 'flood',
    label: 'Flood Risk',
    description: 'NVE flomsonekart revisions and modeled inundation changes.',
    color: 'text-blue-500',
  },
  satellite: {
    key: 'satellite',
    label: 'Satellite Change',
    description: 'AI-detected surface changes from Sentinel-2 imagery.',
    color: 'text-rose-500',
  },
};

export const LAYER_LIST: DataLayer[] = Object.values(LAYERS);

// ---------------------------------------------------------------------------
// Segment metadata
// ---------------------------------------------------------------------------

export const SEGMENTS: Record<
  Segment,
  { label: string; blurb: string; accent: string }
> = {
  construction: {
    label: 'Construction',
    blurb: 'Site monitoring & nearby permit activity',
    accent: 'bg-amber-100 text-amber-700',
  },
  'real-estate': {
    label: 'Real Estate',
    blurb: 'Development pipeline & neighborhood change',
    accent: 'bg-violet-100 text-violet-700',
  },
  solar: {
    label: 'Solar',
    blurb: 'Site suitability, grid permits & shading',
    accent: 'bg-emerald-100 text-emerald-700',
  },
  telecom: {
    label: 'Telecom',
    blurb: 'Tower siting, road works & access',
    accent: 'bg-sky-100 text-sky-700',
  },
  government: {
    label: 'Government',
    blurb: 'Floodplain, hazard & infrastructure oversight',
    accent: 'bg-blue-100 text-blue-700',
  },
};

export const SEVERITY_META: Record<
  Severity,
  { label: string; className: string; dot: string }
> = {
  critical: {
    label: 'Critical',
    className: 'bg-destructive/10 text-destructive border-destructive/20',
    dot: 'bg-destructive',
  },
  high: {
    label: 'High',
    className: 'bg-orange-100 text-orange-700 border-orange-200',
    dot: 'bg-orange-500',
  },
  medium: {
    label: 'Medium',
    className: 'bg-amber-100 text-amber-700 border-amber-200',
    dot: 'bg-amber-500',
  },
  low: {
    label: 'Low',
    className: 'bg-sky-100 text-sky-700 border-sky-200',
    dot: 'bg-sky-500',
  },
  info: {
    label: 'Info',
    className: 'bg-slate-100 text-slate-600 border-slate-200',
    dot: 'bg-slate-400',
  },
};

// ---------------------------------------------------------------------------
// Watch areas — realistic per-segment sample polygons (Norway)
// ---------------------------------------------------------------------------

function ring(
  center: [number, number],
  dx: number,
  dy: number
): [number, number][] {
  const [lon, lat] = center;
  return [
    [lon - dx, lat - dy],
    [lon + dx, lat - dy],
    [lon + dx * 0.6, lat + dy],
    [lon - dx, lat + dy * 0.8],
    [lon - dx, lat - dy],
  ];
}

export const WATCH_AREAS: WatchArea[] = [
  {
    id: 'wa-fjordbyen',
    name: 'Fjordbyen Fase 3',
    segment: 'construction',
    status: 'active',
    location: 'Bjørvika, Oslo',
    center: [10.756, 59.9065],
    polygon: ring([10.756, 59.9065], 0.006, 0.003),
    areaKm2: 0.55,
    layers: ['buildings', 'permits', 'roads', 'satellite'],
    alertsLast30d: 23,
    openAlerts: 4,
    lastChangeAt: '2026-06-29T07:12:00Z',
    createdAt: '2026-02-04T15:00:00Z',
    owner: 'Kari Andersen',
  },
  {
    id: 'wa-grünerløkka',
    name: 'Grünerløkka Acquisition Zone',
    segment: 'real-estate',
    status: 'active',
    location: 'Grünerløkka, Oslo',
    center: [10.76, 59.923],
    polygon: ring([10.76, 59.923], 0.01, 0.006),
    areaKm2: 2.2,
    layers: ['permits', 'buildings', 'roads'],
    alertsLast30d: 17,
    openAlerts: 2,
    lastChangeAt: '2026-06-28T19:40:00Z',
    createdAt: '2026-01-18T12:30:00Z',
    owner: 'Erik Johansen',
  },
  {
    id: 'wa-fosen-vind',
    name: 'Fosen Vind — Parsell B',
    segment: 'solar',
    status: 'active',
    location: 'Åfjord, Trøndelag',
    center: [9.32, 63.95],
    polygon: ring([9.32, 63.95], 0.04, 0.025),
    areaKm2: 19.2,
    layers: ['permits', 'satellite', 'weather', 'flood'],
    alertsLast30d: 11,
    openAlerts: 1,
    lastChangeAt: '2026-06-29T03:05:00Z',
    createdAt: '2025-11-22T09:15:00Z',
    owner: 'Ingrid Haugen',
  },
  {
    id: 'wa-e6-fiber',
    name: 'E6 Fiberkorridor Østfold',
    segment: 'telecom',
    status: 'active',
    location: 'Moss, Viken',
    center: [10.66, 59.435],
    polygon: ring([10.66, 59.435], 0.055, 0.013),
    areaKm2: 10.1,
    layers: ['roads', 'permits', 'buildings'],
    alertsLast30d: 29,
    openAlerts: 6,
    lastChangeAt: '2026-06-29T05:55:00Z',
    createdAt: '2026-03-09T17:45:00Z',
    owner: 'Lars Bakken',
  },
  {
    id: 'wa-alna-flood',
    name: 'Alnaelva Flomsonekart',
    segment: 'government',
    status: 'active',
    location: 'Alna, Oslo',
    center: [10.855, 59.928],
    polygon: ring([10.855, 59.928], 0.045, 0.02),
    areaKm2: 13.0,
    layers: ['flood', 'weather', 'satellite', 'buildings'],
    alertsLast30d: 34,
    openAlerts: 8,
    lastChangeAt: '2026-06-29T06:30:00Z',
    createdAt: '2025-09-30T14:20:00Z',
    owner: 'Tone Lunde',
  },
  {
    id: 'wa-bryggen',
    name: 'Bryggen Kvartal Utvikling',
    segment: 'real-estate',
    status: 'paused',
    location: 'Bryggen, Bergen',
    center: [5.323, 60.3975],
    polygon: ring([5.323, 60.3975], 0.009, 0.005),
    areaKm2: 1.7,
    layers: ['permits', 'buildings', 'flood'],
    alertsLast30d: 9,
    openAlerts: 0,
    lastChangeAt: '2026-06-21T11:10:00Z',
    createdAt: '2026-04-12T10:05:00Z',
    owner: 'Erik Johansen',
  },
  {
    id: 'wa-ryfast',
    name: 'Ryfast Tunnelinngang Stavanger',
    segment: 'construction',
    status: 'active',
    location: 'Hundvåg, Stavanger',
    center: [5.795, 58.998],
    polygon: ring([5.795, 58.998], 0.022, 0.016),
    areaKm2: 7.2,
    layers: ['roads', 'satellite', 'permits'],
    alertsLast30d: 14,
    openAlerts: 3,
    lastChangeAt: '2026-06-27T22:18:00Z',
    createdAt: '2026-05-01T08:00:00Z',
    owner: 'Kari Andersen',
  },
  {
    id: 'wa-trondheim-towers',
    name: 'Trondheim Tårnsiter Øst',
    segment: 'telecom',
    status: 'draft',
    location: 'Malvik, Trøndelag',
    center: [10.68, 63.43],
    polygon: ring([10.68, 63.43], 0.028, 0.022),
    areaKm2: 8.5,
    layers: ['permits', 'roads'],
    alertsLast30d: 0,
    openAlerts: 0,
    lastChangeAt: '2026-06-15T16:00:00Z',
    createdAt: '2026-06-15T16:00:00Z',
    owner: 'Lars Bakken',
  },
];

// ---------------------------------------------------------------------------
// Timeline events
// ---------------------------------------------------------------------------

export const TIMELINE: TimelineEvent[] = [
  {
    id: 'ev-1',
    areaId: 'wa-fjordbyen',
    layer: 'permits',
    severity: 'high',
    title: 'Rammetillatelse innvilget',
    detail:
      'PBE Oslo innvilget rammetillatelse #2026-44190 for et 32-etasjers blokk ved Operagata 5, tilstøtende det overvåkede arealet.',
    source: 'PBE Oslo',
    at: '2026-06-29T07:12:00Z',
  },
  {
    id: 'ev-2',
    areaId: 'wa-fjordbyen',
    layer: 'satellite',
    severity: 'medium',
    title: 'Overflateendring detektert',
    detail:
      'Sentinel-2 endringsdeteksjon flagget 2 200 m² ny grunnarbeid i sørvestre hjørne av parsellen.',
    source: 'Sentinel-2',
    at: '2026-06-28T13:40:00Z',
  },
  {
    id: 'ev-3',
    areaId: 'wa-fjordbyen',
    layer: 'roads',
    severity: 'low',
    title: 'Vegstengning varslet',
    detail: 'Operagata stenger ett kjørefelt for kranrigging fra 1.–8. juli.',
    source: 'Statens vegvesen',
    at: '2026-06-27T09:05:00Z',
  },
  {
    id: 'ev-4',
    areaId: 'wa-alna-flood',
    layer: 'weather',
    severity: 'critical',
    title: 'Flomvarsel utstedt',
    detail:
      'Meteorologisk institutt utstedte oransje flomvarsel; 40–60 mm nedbør ventet over Alnaelva-nedslagsfeltet de neste 6 timene.',
    source: 'met.no',
    at: '2026-06-29T06:30:00Z',
  },
  {
    id: 'ev-5',
    areaId: 'wa-alna-flood',
    layer: 'flood',
    severity: 'high',
    title: 'NVE flomsonekart revidert',
    detail:
      'Foreløpig flomsonekart utvider 200-årsflom-sonen til å inkludere 11 ekstra matrikkelenheter langs Alnaelva.',
    source: 'NVE',
    at: '2026-06-26T15:20:00Z',
  },
  {
    id: 'ev-6',
    areaId: 'wa-fosen-vind',
    layer: 'permits',
    severity: 'medium',
    title: 'Nettilknytning fremskritt',
    detail:
      'Statnett køplass 1147 avansert til anleggstudie; forventet idriftsettelse flyttet til Q2 2027.',
    source: 'Statnett',
    at: '2026-06-29T03:05:00Z',
  },
  {
    id: 'ev-7',
    areaId: 'wa-fosen-vind',
    layer: 'weather',
    severity: 'low',
    title: 'Kulingvarsel Trøndelagskysten',
    detail: 'Kast opp til 22 m/s varslet; sjekk forankring av modulstillaser.',
    source: 'met.no',
    at: '2026-06-25T18:00:00Z',
  },
  {
    id: 'ev-8',
    areaId: 'wa-e6-fiber',
    layer: 'roads',
    severity: 'high',
    title: 'Statens vegvesen asfalteringsprosjekt påbegynt',
    detail:
      'SVV asfaltering langs E6 NB km 92–97 kan komme i konflikt med planlagt kabelgraving.',
    source: 'Statens vegvesen',
    at: '2026-06-29T05:55:00Z',
  },
  {
    id: 'ev-9',
    areaId: 'wa-e6-fiber',
    layer: 'permits',
    severity: 'medium',
    title: 'Gravemelding godkjent',
    detail:
      'Moss kommune godkjente gravemelding for 3,4 km luftspenn fiberkabel langs Rv19.',
    source: 'Moss kommune',
    at: '2026-06-24T11:30:00Z',
  },
  {
    id: 'ev-10',
    areaId: 'wa-grünerløkka',
    layer: 'buildings',
    severity: 'medium',
    title: 'Rivning registrert',
    detail: 'To lagerbygg (totalt 5 200 m²) revet nær Thorvald Meyers gate.',
    source: 'Kartverket',
    at: '2026-06-28T19:40:00Z',
  },
  {
    id: 'ev-11',
    areaId: 'wa-ryfast',
    layer: 'satellite',
    severity: 'info',
    title: 'Ny anleggsvei detektert',
    detail:
      '1,1 km grusvei avbildet nordøst for tunnelportalen; ikke registrert i OSM ennå.',
    source: 'Sentinel-2',
    at: '2026-06-27T22:18:00Z',
  },
  {
    id: 'ev-12',
    areaId: 'wa-grünerløkka',
    layer: 'permits',
    severity: 'low',
    title: 'Reguleringsplan til høring',
    detail:
      'Reguleringsplan S-5644 sendt på offentlig høring med frist 14. juli.',
    source: 'PBE Oslo',
    at: '2026-06-23T14:00:00Z',
  },
];

// ---------------------------------------------------------------------------
// Alert rules & notification channels (settings page)
// ---------------------------------------------------------------------------

export const ALERT_RULES: AlertRule[] = [
  {
    id: 'rule-permits',
    layer: 'permits',
    label: 'Permit filings',
    enabled: true,
    minSeverity: 'low',
    channels: ['email', 'slack'],
  },
  {
    id: 'rule-roads',
    layer: 'roads',
    label: 'Road & closure changes',
    enabled: true,
    minSeverity: 'medium',
    channels: ['email'],
  },
  {
    id: 'rule-buildings',
    layer: 'buildings',
    label: 'Building footprint changes',
    enabled: true,
    minSeverity: 'medium',
    channels: ['slack'],
  },
  {
    id: 'rule-weather',
    layer: 'weather',
    label: 'Weather alerts',
    enabled: true,
    minSeverity: 'high',
    channels: ['email', 'slack', 'sms'],
  },
  {
    id: 'rule-flood',
    layer: 'flood',
    label: 'Flood-risk revisions',
    enabled: true,
    minSeverity: 'high',
    channels: ['email', 'webhook'],
  },
  {
    id: 'rule-satellite',
    layer: 'satellite',
    label: 'Satellite change detection',
    enabled: false,
    minSeverity: 'medium',
    channels: ['webhook'],
  },
];

export const NOTIFICATIONS: NotificationSetting[] = [
  {
    channel: 'email',
    label: 'Email',
    target: 'varsler@geoalerts.no',
    enabled: true,
  },
  { channel: 'slack', label: 'Slack', target: '#geo-varsler', enabled: true },
  {
    channel: 'webhook',
    label: 'Webhook',
    target: 'https://api.geoalerts.no/hooks/varsler',
    enabled: true,
  },
  { channel: 'sms', label: 'SMS', target: '+47 400 55 148', enabled: false },
];

export const CHANNEL_LABEL: Record<Channel, string> = {
  email: 'Email',
  slack: 'Slack',
  webhook: 'Webhook',
  sms: 'SMS',
};

// ---------------------------------------------------------------------------
// Lookups
// ---------------------------------------------------------------------------

export function getArea(id: string): WatchArea | undefined {
  return WATCH_AREAS.find((a) => a.id === id);
}

export function eventsForArea(id: string): TimelineEvent[] {
  return TIMELINE.filter((e) => e.areaId === id).sort(
    (a, b) => +new Date(b.at) - +new Date(a.at)
  );
}

export function recentEvents(limit = 8): TimelineEvent[] {
  return [...TIMELINE]
    .sort((a, b) => +new Date(b.at) - +new Date(a.at))
    .slice(0, limit);
}

export const STATS = {
  totalAreas: WATCH_AREAS.length,
  activeAreas: WATCH_AREAS.filter((a) => a.status === 'active').length,
  openAlerts: WATCH_AREAS.reduce((s, a) => s + a.openAlerts, 0),
  alerts30d: WATCH_AREAS.reduce((s, a) => s + a.alertsLast30d, 0),
  areaKm2: Math.round(WATCH_AREAS.reduce((s, a) => s + a.areaKm2, 0) * 10) / 10,
};
