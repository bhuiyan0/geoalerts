// Mock AI summaries per watch area. In production these would be generated
// from the event stream by an LLM; here they are precomputed for the prototype.

export interface AiSummary {
  headline: string;
  body: string;
  bullets: string[];
  confidence: number; // 0..1
  generatedAt: string;
}

export const AI_SUMMARIES: Record<string, AiSummary> = {
  'wa-hudson-yards': {
    headline:
      'Adjacent high-rise breaking ground — expect access and crane conflicts',
    body: 'Activity around the parcel intensified this week. A new 38-story foundation permit was filed next door, and satellite imagery confirms fresh ground disturbance in the southwest corner. Combined with the 11th Ave lane closure, site logistics for deliveries and crane staging should be re-checked.',
    bullets: [
      '1 high-severity permit filing in the last 24h',
      '2,400 m² of new ground disturbance detected',
      '11th Ave partially closed through Jul 6',
    ],
    confidence: 0.86,
    generatedAt: '2026-06-29T07:20:00Z',
  },
  'wa-harris-floodplain': {
    headline: 'Active flood threat plus an expanding regulatory floodplain',
    body: "A flash flood warning is in effect with 3–5 inches of rain forecast over the bayou watershed. Separately, FEMA's preliminary FIRM would pull 14 more parcels into the 1% annual-chance zone along Allen Pkwy. Near-term response and longer-term floodplain notifications both warrant attention.",
    bullets: [
      'Critical NWS flash flood warning now active',
      'FEMA proposes adding 14 parcels to the floodplain',
      '8 open alerts — highest of any area',
    ],
    confidence: 0.91,
    generatedAt: '2026-06-29T06:40:00Z',
  },
  'wa-mojave-solar': {
    headline: 'Interconnection advancing; weather low-risk this week',
    body: "The project's CAISO queue position advanced to facilities study, nudging the estimated commercial operation date to Q2 2027. Weather risk is modest — a passing high-wind advisory suggests checking panel-staging tie-downs, but no severe threats are modeled.",
    bullets: [
      'CAISO queue advanced to facilities study',
      'Estimated COD shifted to Q2 2027',
      'High-wind advisory (gusts to 45 mph)',
    ],
    confidence: 0.78,
    generatedAt: '2026-06-29T03:15:00Z',
  },
  'wa-i85-corridor': {
    headline: 'DOT repaving may collide with planned conduit trenching',
    body: "GDOT started milling on I-85 NB between mile markers 99–104, overlapping the corridor's planned trenching window. A county ROW permit for 2.1 miles of aerial fiber was approved, so coordination with the DOT schedule is the immediate priority.",
    bullets: [
      'GDOT repaving overlaps trenching plan',
      '2.1 mi aerial fiber ROW permit approved',
      '6 open alerts across the corridor',
    ],
    confidence: 0.83,
    generatedAt: '2026-06-29T06:05:00Z',
  },
  'wa-river-north': {
    headline: 'Redevelopment pipeline heating up',
    body: 'Two warehouse footprints were demolished near W Erie St, and a planned-development zoning hearing (PD-1422) is set for July 14. Both signal accelerating redevelopment in the acquisition zone worth tracking for comps and competition.',
    bullets: [
      '5,800 m² of warehouse footprint removed',
      'Zoning hearing PD-1422 on Jul 14',
      '2 open alerts',
    ],
    confidence: 0.74,
    generatedAt: '2026-06-28T20:00:00Z',
  },
  'wa-permian-pad': {
    headline: 'New access road detected before it hit public maps',
    body: 'Satellite change detection imaged a 1.3 km gravel access road northeast of the pad that has not yet appeared in OpenStreetMap. No permit activity is associated yet — useful early signal for routing and lease activity.',
    bullets: [
      '1.3 km new access road detected',
      'Not yet reflected in OSM',
      '3 open alerts',
    ],
    confidence: 0.69,
    generatedAt: '2026-06-27T22:30:00Z',
  },
  'wa-seaport': {
    headline: 'Quiet while paused — no new signals',
    body: 'Monitoring is paused for this area, so no fresh alerts have been ingested. Recent history showed routine permit and flood-line activity. Resume monitoring to pick up changes again.',
    bullets: ['Monitoring paused', '0 open alerts', 'Last change Jun 21'],
    confidence: 0.6,
    generatedAt: '2026-06-21T11:20:00Z',
  },
  'wa-front-range': {
    headline: 'Draft area — not yet monitoring',
    body: 'This watch area is still a draft. Define the polygon and enable layers to begin ingesting permit and road-network changes for the tower sites.',
    bullets: ['Draft status', '2 layers selected', 'No alerts yet'],
    confidence: 0.5,
    generatedAt: '2026-06-15T16:05:00Z',
  },
};

export function summaryFor(id: string): AiSummary | undefined {
  return AI_SUMMARIES[id];
}
