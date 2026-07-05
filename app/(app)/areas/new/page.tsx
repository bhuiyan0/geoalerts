'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Check, MapPin, Ruler } from 'lucide-react';
import { Topbar } from '@/components/layout/topbar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { PolygonDraw } from '@/components/map/polygon-draw';
import { LayerToggle } from '@/components/map/layer-toggle';
import { SEGMENTS } from '@/lib/mock-data';
import type { LayerKey, Segment } from '@/lib/types';
import { approxAreaKm2 } from '@/lib/utils';

export default function NewAreaPage() {
  const [name, setName] = useState('');
  const [segment, setSegment] = useState<Segment>('construction');
  const [layers, setLayers] = useState<LayerKey[]>(['permits', 'roads']);
  const [ring, setRing] = useState<[number, number][] | null>(null);

  const areaKm2 = useMemo(() => (ring ? approxAreaKm2(ring) : 0), [ring]);
  const canSave = name.trim().length > 0 && ring !== null && layers.length > 0;

  const toggleLayer = (key: LayerKey) =>
    setLayers((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );

  return (
    <>
      <Topbar title="New watch area" />

      <main className="p-4 pt-16 md:p-6 lg:pt-6">
        <Link
          href="/dashboard"
          className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" /> Back to dashboard
        </Link>

        <div className="grid gap-6 lg:grid-cols-5">
          {/* Map */}
          <div className="lg:col-span-3">
            <Card className="overflow-hidden p-0">
              <div className="flex items-center justify-between border-b px-4 py-2.5">
                <p className="text-sm font-medium">Draw the area to monitor</p>
                <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Ruler className="size-3.5" />
                  {ring ? `${areaKm2.toFixed(2)} km²` : 'No polygon yet'}
                </span>
              </div>
              <PolygonDraw onChange={setRing} className="h-[480px] w-full" />
            </Card>
            <p className="mt-2 text-xs text-muted-foreground">
              Use the polygon tool (top-right of the map) to sketch your area,
              then double-click to finish. You can edit vertices anytime.
            </p>
          </div>

          {/* Form */}
          <div className="space-y-6 lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="name">Area name</Label>
                  <Input
                    id="name"
                    placeholder="e.g. Hudson Yards Phase 3"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="segment">Use case</Label>
                  <Select
                    id="segment"
                    value={segment}
                    onChange={(e) => setSegment(e.target.value as Segment)}
                  >
                    {Object.entries(SEGMENTS).map(([key, s]) => (
                      <option key={key} value={key}>
                        {s.label} — {s.blurb}
                      </option>
                    ))}
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Layers to monitor</CardTitle>
              </CardHeader>
              <CardContent>
                <LayerToggle active={layers} onToggle={toggleLayer} />
              </CardContent>
            </Card>

            {/* Summary / save */}
            <Card>
              <CardContent className="space-y-3 pt-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Area</span>
                  <span className="font-medium">
                    {ring ? `${areaKm2.toFixed(2)} km²` : '—'}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Layers</span>
                  <span className="font-medium">{layers.length} selected</span>
                </div>
                <Button className="w-full" disabled={!canSave}>
                  <Check className="size-4" />
                  Create watch area
                </Button>
                {!canSave && (
                  <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <MapPin className="size-3.5" />
                    Name the area, draw a polygon, and pick at least one layer.
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </>
  );
}
