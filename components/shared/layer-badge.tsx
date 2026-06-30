import {
  Building2,
  CloudRain,
  FileCheck2,
  Route,
  Satellite,
  Waves,
} from 'lucide-react';
import type { LayerKey } from '@/lib/types';
import { LAYERS } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

export const LAYER_ICON: Record<LayerKey, typeof Route> = {
  roads: Route,
  buildings: Building2,
  weather: CloudRain,
  permits: FileCheck2,
  flood: Waves,
  satellite: Satellite,
};

export function LayerIcon({
  layer,
  className,
}: {
  layer: LayerKey;
  className?: string;
}) {
  const Icon = LAYER_ICON[layer];
  return <Icon className={cn(LAYERS[layer].color, className)} />;
}

export function LayerChip({ layer }: { layer: LayerKey }) {
  const l = LAYERS[layer];
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border bg-background px-2 py-1 text-xs font-medium">
      <LayerIcon layer={layer} className="size-3.5" />
      {l.label.split(' ')[0]}
    </span>
  );
}
