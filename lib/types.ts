// Domain types for the GeoAlerts prototype.

export type Severity = 'critical' | 'high' | 'medium' | 'low' | 'info';

export type WatchStatus = 'active' | 'paused' | 'draft';

/** The vertical / persona a watch area belongs to. */
export type Segment =
  'construction' | 'real-estate' | 'solar' | 'telecom' | 'government';

/** A monitored data source layer. */
export type LayerKey =
  'roads' | 'buildings' | 'weather' | 'permits' | 'flood' | 'satellite';

export interface DataLayer {
  key: LayerKey;
  label: string;
  description: string;
  /** Tailwind text/border color token, e.g. "text-info". */
  color: string;
}

export interface WatchArea {
  id: string;
  name: string;
  segment: Segment;
  status: WatchStatus;
  /** Human location label. */
  location: string;
  /** Closed ring of [lon, lat] coordinates. */
  polygon: [number, number][];
  /** [lon, lat] centroid for map fly-to. */
  center: [number, number];
  areaKm2: number;
  /** Layers enabled for monitoring. */
  layers: LayerKey[];
  alertsLast30d: number;
  openAlerts: number;
  lastChangeAt: string; // ISO
  createdAt: string; // ISO
  owner: string;
}

export interface TimelineEvent {
  id: string;
  areaId: string;
  layer: LayerKey;
  severity: Severity;
  title: string;
  detail: string;
  source: string;
  at: string; // ISO
}

export interface AlertRule {
  id: string;
  layer: LayerKey;
  label: string;
  enabled: boolean;
  minSeverity: Severity;
  channels: Channel[];
}

export type Channel = 'email' | 'slack' | 'webhook' | 'sms';

export interface NotificationSetting {
  channel: Channel;
  label: string;
  target: string;
  enabled: boolean;
}
