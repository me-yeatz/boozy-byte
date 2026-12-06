import { useEffect, useState } from 'react';
import { CalendarDays, ChevronDown, Clock, Eye, Globe2, MapPin } from 'lucide-react';
import type { VisitorSnapshot } from '../hooks/useVisitorStats';

interface VisitorBadgeProps {
  snapshot: VisitorSnapshot | null;
  statsReachable: boolean;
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

export default function VisitorBadge({ snapshot, statsReachable }: VisitorBadgeProps) {
  const [expanded, setExpanded] = useState(false);
  const [now, setNow] = useState(() => new Date());

  // Local clock on the visitor's device.
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const dateLabel = dateFormatter.format(now);
  const timeLabel = timeFormatter.format(now);
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const locationLabel = snapshot?.location.label ?? 'Locating visitor…';

  return (
    <section
      id="visitor-stats"
      aria-label="Daily visitor counter"
      className="mt-8 overflow-hidden rounded-xl border border-slate-800 bg-[#0A111B]"
    >
      <div className="h-0.5 w-full bg-gradient-to-r from-[#00D4FF] via-[#4ADE00] to-transparent" />

      <div className="flex flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <div>
            <p className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#00D4FF]">
              <CalendarDays className="h-3 w-3 shrink-0" aria-hidden="true" />
              Daily Visitors
            </p>
            <div className="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-1">
              <span
                aria-live="polite"
                className="font-mono text-2xl font-bold leading-none tabular-nums text-white"
              >
                {snapshot ? numberFormatter.format(snapshot.todayViews) : '···'}
              </span>
              <span className="text-xs font-medium text-slate-400">visits today</span>
              {snapshot && (
                <span className="rounded-full border border-slate-700 bg-slate-900/90 px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-300">
                  {numberFormatter.format(snapshot.totalViews)} total ·{' '}
                  {numberFormatter.format(snapshot.uniqueVisitors)} unique
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
          <div className="space-y-1 font-mono text-[11px] text-slate-300 sm:text-right">
            <p className="flex items-center gap-1.5 sm:justify-end" title="Your local date and time">
              <Clock className="h-3 w-3 shrink-0 text-[#00D4FF]" aria-hidden="true" />
              <span className="tabular-nums">{dateLabel}</span>
              <span className="text-slate-500" aria-hidden="true">
                ·
              </span>
              <span className="font-semibold tabular-nums text-white">{timeLabel}</span>
            </p>
            <p className="flex items-center gap-1.5 sm:justify-end" title="Visitor location">
              <MapPin className="h-3 w-3 shrink-0 text-[#FF6B9D]" aria-hidden="true" />
              <span className="truncate">{locationLabel}</span>
            </p>
          </div>

          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            aria-expanded={expanded}
            aria-label={expanded ? 'Hide daily visitor log' : 'Show daily visitor log'}
            className="inline-flex min-h-[34px] shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-700/80 bg-[#070B12] px-3 py-1.5 font-mono text-[11px] font-semibold text-slate-300 transition-colors hover:border-[#00D4FF]/60 hover:text-white"
          >
            <span>{expanded ? 'Hide Log' : 'Daily Log'}</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {expanded && (
        <div className="border-t border-slate-800/80 bg-[#070B12]/70 px-4 py-4 sm:px-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-1">
              <div className="rounded-md border border-slate-800 bg-slate-900/60 px-3 py-2">
                <p className="font-mono text-[9px] uppercase tracking-wider text-slate-500">
                  Unique visitors
                </p>
                <p className="font-mono text-base font-bold tabular-nums text-white">
                  {snapshot ? numberFormatter.format(snapshot.uniqueVisitors) : '—'}
                </p>
              </div>
              <div className="rounded-md border border-slate-800 bg-slate-900/60 px-3 py-2">
                <p className="flex items-center gap-1 font-mono text-[9px] uppercase tracking-wider text-slate-500">
                  <Eye className="h-2.5 w-2.5" aria-hidden="true" /> Total visits
                </p>
                <p className="font-mono text-base font-bold tabular-nums text-white">
                  {snapshot ? numberFormatter.format(snapshot.totalViews) : '—'}
                </p>
              </div>
            </div>

            {snapshot && snapshot.dailyHistory.length > 0 && (
              <div className="rounded-md border border-slate-800 bg-slate-900/40 px-3 py-2.5">
                <p className="font-mono text-[9px] uppercase tracking-wider text-slate-500">
                  Daily visits record
                </p>
                <ul className="mt-1.5 space-y-1">
                  {snapshot.dailyHistory.map((day) => (
                    <li
                      key={day.date}
                      className="flex items-center justify-between gap-2 font-mono text-[11px]"
                    >
                      <span
                        className={day.date === snapshot.todayDate ? 'text-[#4ADE00]' : 'text-slate-400'}
                      >
                        {day.date}
                        {day.date === snapshot.todayDate ? ' (Today)' : ''}
                      </span>
                      <span className="tabular-nums text-slate-200">
                        {numberFormatter.format(day.views)} visits
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {snapshot && snapshot.topLocations.length > 0 && (
              <div className="rounded-md border border-slate-800 bg-slate-900/40 px-3 py-2.5">
                <p className="font-mono text-[9px] uppercase tracking-wider text-slate-500">
                  Top locations
                </p>
                <ul className="mt-1.5 space-y-1">
                  {snapshot.topLocations.map((entry) => (
                    <li
                      key={entry.label}
                      className="flex items-center justify-between gap-2 font-mono text-[11px]"
                    >
                      <span className="truncate text-slate-400">{entry.label}</span>
                      <span className="tabular-nums text-slate-300">{entry.count}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <p className="mt-3 flex items-center gap-1.5 font-mono text-[10px] text-slate-500">
            <Globe2 className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span className="truncate">
              Device: {timezone}
              {snapshot ? ` · Log TZ: ${snapshot.serverTimezone}` : ''}
            </span>
          </p>

          {!statsReachable && (
            <p className="mt-1 text-[10px] text-amber-400/80">
              Visitor stats are temporarily unavailable.
            </p>
          )}
        </div>
      )}
    </section>
  );
}
