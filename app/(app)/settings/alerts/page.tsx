'use client';

import { useState } from 'react';
import { Mail, MessageSquare, Webhook, Smartphone, Save } from 'lucide-react';
import { Topbar } from '@/components/layout/topbar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { LayerIcon } from '@/components/shared/layer-badge';
import {
  ALERT_RULES,
  NOTIFICATIONS,
  LAYERS,
  CHANNEL_LABEL,
} from '@/lib/mock-data';
import type {
  AlertRule,
  Channel,
  NotificationSetting,
  Severity,
} from '@/lib/types';

const SEVERITIES: Severity[] = ['info', 'low', 'medium', 'high', 'critical'];
const CHANNEL_ICON: Record<Channel, typeof Mail> = {
  email: Mail,
  slack: MessageSquare,
  webhook: Webhook,
  sms: Smartphone,
};

export default function AlertSettingsPage() {
  const [rules, setRules] = useState<AlertRule[]>(ALERT_RULES);
  const [channels, setChannels] =
    useState<NotificationSetting[]>(NOTIFICATIONS);
  const [digest, setDigest] = useState('realtime');
  const [quietHours, setQuietHours] = useState(true);

  const updateRule = (id: string, patch: Partial<AlertRule>) =>
    setRules((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)));

  const toggleRuleChannel = (id: string, ch: Channel) =>
    setRules((prev) =>
      prev.map((r) =>
        r.id === id
          ? {
              ...r,
              channels: r.channels.includes(ch)
                ? r.channels.filter((c) => c !== ch)
                : [...r.channels, ch],
            }
          : r
      )
    );

  const updateChannel = (ch: Channel, patch: Partial<NotificationSetting>) =>
    setChannels((prev) =>
      prev.map((c) => (c.channel === ch ? { ...c, ...patch } : c))
    );

  return (
    <>
      <Topbar
        title="Alert settings"
        action={
          <Button size="sm">
            <Save className="size-4" /> Save changes
          </Button>
        }
      />

      <main className="mx-auto max-w-4xl space-y-6 p-4 pt-16 md:p-6 lg:pt-6">
        {/* Notification channels */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Notification channels</CardTitle>
            <CardDescription>
              Where GeoAlerts delivers alerts. Configure once, reuse across
              rules.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {channels.map((c) => {
              const Icon = CHANNEL_ICON[c.channel];
              return (
                <div
                  key={c.channel}
                  className="flex flex-col gap-3 rounded-lg border p-3 sm:flex-row sm:items-center"
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-muted/60">
                    <Icon className="size-4 text-muted-foreground" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium">{c.label}</p>
                    <Input
                      value={c.target}
                      onChange={(e) =>
                        updateChannel(c.channel, { target: e.target.value })
                      }
                      className="mt-1.5 h-8 text-xs"
                      aria-label={`${c.label} target`}
                    />
                  </div>
                  <Switch
                    checked={c.enabled}
                    onCheckedChange={(v) =>
                      updateChannel(c.channel, { enabled: v })
                    }
                  />
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* Per-layer rules */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Alert rules by layer</CardTitle>
            <CardDescription>
              Choose which changes trigger alerts, the minimum severity, and the
              delivery channels.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {rules.map((rule) => (
              <div key={rule.id} className="rounded-lg border p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex size-9 items-center justify-center rounded-md border bg-muted/40">
                      <LayerIcon layer={rule.layer} className="size-4" />
                    </span>
                    <div>
                      <p className="text-sm font-medium">{rule.label}</p>
                      <p className="text-xs text-muted-foreground">
                        {LAYERS[rule.layer].description}
                      </p>
                    </div>
                  </div>
                  <Switch
                    checked={rule.enabled}
                    onCheckedChange={(v) => updateRule(rule.id, { enabled: v })}
                  />
                </div>

                {rule.enabled && (
                  <>
                    <Separator className="my-3" />
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-2">
                        <Label className="text-xs text-muted-foreground">
                          Min severity
                        </Label>
                        <Select
                          value={rule.minSeverity}
                          onChange={(e) =>
                            updateRule(rule.id, {
                              minSeverity: e.target.value as Severity,
                            })
                          }
                          className="h-8 w-32 text-xs"
                        >
                          {SEVERITIES.map((s) => (
                            <option key={s} value={s}>
                              {s[0].toUpperCase() + s.slice(1)}
                            </option>
                          ))}
                        </Select>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        {(Object.keys(CHANNEL_LABEL) as Channel[]).map((ch) => {
                          const on = rule.channels.includes(ch);
                          const Icon = CHANNEL_ICON[ch];
                          return (
                            <button
                              key={ch}
                              type="button"
                              onClick={() => toggleRuleChannel(rule.id, ch)}
                              className={
                                'inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ' +
                                (on
                                  ? 'border-primary/30 bg-primary/10 text-primary'
                                  : 'text-muted-foreground hover:bg-accent')
                              }
                            >
                              <Icon className="size-3.5" />
                              {CHANNEL_LABEL[ch]}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </>
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Delivery preferences */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Delivery preferences</CardTitle>
            <CardDescription>Control timing and frequency.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium">Delivery frequency</p>
                <p className="text-xs text-muted-foreground">
                  How often batched alerts are sent.
                </p>
              </div>
              <Select
                value={digest}
                onChange={(e) => setDigest(e.target.value)}
                className="h-9 w-40"
              >
                <option value="realtime">Real-time</option>
                <option value="hourly">Hourly digest</option>
                <option value="daily">Daily digest</option>
                <option value="weekly">Weekly digest</option>
              </Select>
            </div>
            <Separator />
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium">Quiet hours (10pm–7am)</p>
                <p className="text-xs text-muted-foreground">
                  Hold non-critical alerts overnight; critical always sends.
                </p>
              </div>
              <Switch checked={quietHours} onCheckedChange={setQuietHours} />
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button>
            <Save className="size-4" /> Save changes
          </Button>
        </div>
      </main>
    </>
  );
}
