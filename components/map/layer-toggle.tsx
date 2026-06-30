'use client';

import type { LayerKey } from '@/lib/types';
import { LAYER_LIST } from '@/lib/mock-data';
import { Switch } from '@/components/ui/switch';
import { LayerIcon } from '@/components/shared/layer-badge';

export function LayerToggle({
  active,
  onToggle,
  variant = 'list',
}: {
  active: LayerKey[];
  onToggle: (key: LayerKey) => void;
  variant?: 'list' | 'overlay';
}) {
  const items = (
    <>
      {LAYER_LIST.map((l) => {
        const on = active.includes(l.key);
        return (
          <label
            key={l.key}
            className="flex cursor-pointer items-start gap-3 rounded-lg border bg-background p-3 transition-colors hover:bg-accent/50"
          >
            <span className="mt-0.5">
              <LayerIcon layer={l.key} className="size-4" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-medium">{l.label}</span>
              {variant === 'list' && (
                <span className="mt-0.5 block text-xs text-muted-foreground">
                  {l.description}
                </span>
              )}
            </span>
            <Switch checked={on} onCheckedChange={() => onToggle(l.key)} />
          </label>
        );
      })}
    </>
  );

  if (variant === 'overlay') {
    return (
      <div className="w-64 space-y-2 rounded-xl border bg-background/95 p-3 shadow-lg backdrop-blur">
        <p className="px-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Map layers
        </p>
        {items}
      </div>
    );
  }

  return <div className="space-y-2">{items}</div>;
}
