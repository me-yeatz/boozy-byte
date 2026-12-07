import { useEffect, useState } from 'react';

export interface VisitorLocation {
  city: string | null;
  country: string | null;
  countryCode: string | null;
  label: string;
}

export interface DailyVisitRecord {
  date: string;
  views: number;
}

export interface VisitorSnapshot {
  totalViews: number;
  uniqueVisitors: number;
  todayDate: string;
  todayViews: number;
  dailyHistory: DailyVisitRecord[];
  location: VisitorLocation;
  topLocations: Array<{ label: string; count: number }>;
  recentVisits: Array<{ at: string; location: string }>;
  lastVisitAt: string | null;
  serverTime: string;
  serverTimezone: string;
}

export function useVisitorStats() {
  const [snapshot, setSnapshot] = useState<VisitorSnapshot | null>(null);
  const [statsReachable, setStatsReachable] = useState(true);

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
        setStatsReachable(true);
      } catch {
        if (active) setStatsReachable(false);
      }
    };

    const refreshStats = async () => {
      try {
        const response = await fetch('/api/visitors', {
          headers: { Accept: 'application/json' },
          cache: 'no-store',
        });
        if (!response.ok) return;
        const data = (await response.json()) as VisitorSnapshot;
        if (active) {
          setSnapshot(data);
          setStatsReachable(true);
        }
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

  return { snapshot, statsReachable };
}
