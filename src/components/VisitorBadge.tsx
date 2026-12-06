import { useEffect, useState } from 'react';
import { ChevronUp, Clock, Eye, Globe2, MapPin } from 'lucide-react';

interface VisitorLocation {
  city: string | null;
  country: string | null;
  countryCode: string | null;
  label: string;
}

interface VisitorSnapshot {
  totalViews: number;
  uniqueVisitors: number;
  online: number;
  todayViews: number;
  location: VisitorLocation;
  topLocations: Array<{ label: string; count: number }>;
  recentVisits: Array<{ at: string; location: string }>;
  lastVisitAt: string | null;
  serverTime: string;
  serverTimezone: string;
}

const numberFormatter = new Intl.NumberFormat('en-MY');
const dateFormatter = new Intl.DateTimeFormat(undefined, {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
  year: 'numeric',
});
const timeFormatter = new Intl.DateTimeFormat(undefined, {
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
});

export default function VisitorBadge() {
  const [snapshot, setSnapshot] = useState<VisitorSnapshot | null>(null);
  const [online, setOnline] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [now, setNow] = useState(() => new Date());

  // Live local clock on the visitor's device.
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    let active = true;

    const registerVisit = async () => {
      try {
        const response = await fetch('/api/visit', {
          method: 'POST',
          headers: { Accept: 'application/json' },
          cache: 'no-store',
        });
        if (!response.ok) {
          throw new Error(`Visit request failed: ${response.status}`);
        }
        const data = (await response.json()) as VisitorSnapshot;
        if (!active) return;
        setSnapshot(data);
        setOnline(true);
      } catch {
        if (active) setOnline(false);
      }
    };

    // Refresh counters / online presence without creating another page view.
    const refreshStats = async () => {
      try {
        const response = await fetch('/api/visitors', {
          headers: { Accept: 'application/json' },
          cache: 'no-store',
        });
        if (!response.ok) return;
        const data = (await response.json()) as VisitorSnapshot;
        if (active) setSnapshot(data);
      } catch {
        // Keep the last known snapshot if a refresh fails.
      }
    };

    void registerVisit();
    const poll = window.setInterval(refreshStats, 60_000);

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        void refreshStats();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      active = false;
      window.clearInterval(poll);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  const dateLabel = dateFormatter.format(now);
  const timeLabel = timeFormatter.format(now);
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const locationLabel = snapshot?.location.label ?? 'Locating visitor…';

  return (
    <aside
      aria-label="Live visitor counter"
      className="fixed bottom-3 left-3 z-40 w-[min(19rem,calc(100vw-1.5rem))] sm:bottom-4 sm:left-4"
    >
      <div className="overflow-hidden rounded-xl border border-slate-700/80 bg-[#0A111B]/95 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-md">
        <div className="h-0.5 w-full bg-gradient-to-r from-[#00D4FF] via-[#4ADE00] to-transparent" />

        <div className="flex items-start justify-between gap-2 px-3 pt-2.5">
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#4ADE00]">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4ADE00] opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#4ADE00]" />
              </span>
              Live traffic
            </p>

            <div className="mt-1 flex flex-wrap items-baseline gap-x-1.5 gap-y-1">
              <span
                aria-live="polite"
                className="font-mono text-xl font-bold leading-none tabular-nums text-white"
              >
                {snapshot ? numberFormatter.format(snapshot.uniqueVisitors) : '···'}
              </span>
              <span className="text-[11px] font-medium leading-none text-slate-400">visitors</span>
              {snapshot && (
                <span className="rounded-full border border-[#4ADE00]/40 bg-[#4ADE00]/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold leading-none text-[#4ADE00]">
                  {snapshot.online} online
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            aria-expanded={expanded}
            aria-label={expanded ? 'Hide visitor details' : 'Show visitor details'}
            className="inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-md border border-slate-700/80 text-slate-400 transition-colors hover:border-[#00D4FF]/60 hover:text-white"
          >
            <ChevronUp
              className={`h-3.5 w-3.5 transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>
        </div>

        <div className="mt-2 space-y-1 px-3 pb-2.5 font-mono text-[11px] text-slate-300">
          <p className="flex items-center gap-1.5" title="Your local date and time">
            <Clock className="h-3 w-3 shrink-0 text-[#00D4FF]" aria-hidden="true" />
            <span className="tabular-nums">{dateLabel}</span>
            <span className="text-slate-500" aria-hidden="true">
              ·
            </span>
            <span className="font-semibold tabular-nums text-white">{timeLabel}</span>
          </p>
          <p className="flex items-center gap-1.5" title="Visitor location">
            <MapPin className="h-3 w-3 shrink-0 text-[#FF6B9D]" aria-hidden="true" />
            <span className="truncate">{locationLabel}</span>
          </p>
        </div>

        {expanded && (
          <div className="border-t border-slate-800/80 px-3 py-2.5">
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-md border border-slate-800 bg-slate-900/60 px-2 py-1.5">
                <p className="font-mono text-[9px] uppercase tracking-wider text-slate-500">Today</p>
                <p className="font-mono text-sm font-bold tabular-nums text-white">
                  {snapshot ? numberFormatter.format(snapshot.todayViews) : '—'}
                </p>
              </div>
              <div className="rounded-md border border-slate-800 bg-slate-900/60 px-2 py-1.5">
                <p className="flex items-center gap-1 font-mono text-[9px] uppercase tracking-wider text-slate-500">
                  <Eye className="h-2.5 w-2.5" aria-hidden="true" /> Total views
                </p>
                <p className="font-mono text-sm font-bold tabular-nums text-white">
                  {snapshot ? numberFormatter.format(snapshot.totalViews) : '—'}
                </p>
              </div>
            </div>

            {snapshot && snapshot.topLocations.length > 0 && (
              <ul className="mt-2 space-y-1">
                {snapshot.topLocations.map((entry) => (
                  <li
                    key={entry.label}
                    className="flex items-center justify-between gap-2 font-mono text-[10px]"
                  >
                    <span className="truncate text-slate-400">{entry.label}</span>
                    <span className="tabular-nums text-slate-300">{entry.count}</span>
                  </li>
                ))}
              </ul>
            )}

            <p className="mt-2 flex items-center gap-1 font-mono text-[9px] text-slate-500">
              <Globe2 className="h-2.5 w-2.5 shrink-0" aria-hidden="true" />
              <span className="truncate">
                Device timezone: {timezone}
                {snapshot ? ` · Server: ${snapshot.serverTimezone}` : ''}
              </span>
            </p>

            {!online && (
              <p className="mt-1 text-[9px] text-amber-400/80">
                Visitor stats are temporarily unavailable.
              </p>
            )}
          </div>
        )}
      </div>
    </aside>
  );
}
