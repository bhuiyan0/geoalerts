'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Map,
  Plus,
  Bell,
  Settings,
  Globe2,
  LifeBuoy,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { WATCH_AREAS } from '@/lib/mock-data';

const NAV = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/areas/new', label: 'New Watch Area', icon: Plus },
  { href: '/settings/alerts', label: 'Alert Settings', icon: Bell },
];

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === '/dashboard'
      ? pathname === '/dashboard'
      : pathname.startsWith(href);

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-14 items-center gap-2 border-b px-5">
        <span className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
          <Globe2 className="size-4" />
        </span>
        <span className="font-semibold tracking-tight">GeoAlerts</span>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        {NAV.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                active
                  ? 'bg-primary/10 text-primary'
                  : 'text-muted-foreground hover:bg-accent hover:text-foreground'
              )}
            >
              <item.icon className="size-4" />
              {item.label}
            </Link>
          );
        })}

        <div className="px-3 pb-1 pt-5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Watch Areas
        </div>
        {WATCH_AREAS.filter((a) => a.status === 'active')
          .slice(0, 5)
          .map((a) => {
            const active = pathname === `/areas/${a.id}`;
            return (
              <Link
                key={a.id}
                href={`/areas/${a.id}`}
                onClick={onNavigate}
                className={cn(
                  'flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors',
                  active
                    ? 'bg-accent text-foreground'
                    : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                )}
              >
                <Map className="size-4 shrink-0" />
                <span className="truncate">{a.name}</span>
                {a.openAlerts > 0 && (
                  <span className="ml-auto flex size-5 shrink-0 items-center justify-center rounded-full bg-destructive/10 text-[10px] font-semibold text-destructive">
                    {a.openAlerts}
                  </span>
                )}
              </Link>
            );
          })}
      </nav>

      <div className="space-y-1 border-t p-3">
        <Link
          href="/settings/alerts"
          onClick={onNavigate}
          className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
        >
          <Settings className="size-4" />
          Settings
        </Link>
        <a
          href="#"
          className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
        >
          <LifeBuoy className="size-4" />
          Help & docs
        </a>
      </div>
    </div>
  );
}
