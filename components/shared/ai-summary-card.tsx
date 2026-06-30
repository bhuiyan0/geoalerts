import { Sparkles, Check } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { timeAgo } from '@/lib/utils';
import type { AiSummary } from '@/lib/ai-summary';

export function AiSummaryCard({ summary }: { summary: AiSummary }) {
  const pct = Math.round(summary.confidence * 100);
  return (
    <Card className="overflow-hidden border-primary/20">
      <div className="flex items-center justify-between gap-2 border-b bg-primary/5 px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="flex size-7 items-center justify-center rounded-md bg-primary/10 text-primary">
            <Sparkles className="size-4" />
          </span>
          <p className="text-sm font-semibold">AI Summary</p>
        </div>
        <span className="text-xs text-muted-foreground">
          {pct}% confidence · {timeAgo(summary.generatedAt)}
        </span>
      </div>
      <div className="p-5">
        <p className="font-medium leading-snug">{summary.headline}</p>
        <p className="mt-2 text-sm text-muted-foreground">{summary.body}</p>
        <ul className="mt-4 space-y-2">
          {summary.bullets.map((b) => (
            <li key={b} className="flex items-start gap-2 text-sm">
              <Check className="mt-0.5 size-4 shrink-0 text-success" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}
