import { useEffect, useState } from "preact/hooks";

export function useLiveClock(intervalMs = 100): Date {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const interval = window.setInterval(() => setNow(new Date()), intervalMs);
    return () => window.clearInterval(interval);
  }, [intervalMs]);

  return now;
}
