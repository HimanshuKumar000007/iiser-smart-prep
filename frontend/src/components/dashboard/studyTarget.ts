import { useEffect, useState } from 'react';

// Keep the existing planning date. This is not an official exam announcement.
export const studyTarget = '2027-06-07';
const day = 86_400_000;
const offset = 330 * 60_000; // India Standard Time
const targetDay = Date.parse(studyTarget + 'T00:00:00Z') / day;
export const targetLabel = new Date(studyTarget).toLocaleDateString('en-GB', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata',
});

export function daysToTarget(now = Date.now()) {
  return targetDay - Math.floor((now + offset) / day);
}

export function useStudyCountdown() {
  const [days, setDays] = useState(() => daysToTarget());
  useEffect(() => {
    let timer: number;
    const sync = () => {
      window.clearTimeout(timer);
      const now = Date.now();
      setDays(daysToTarget(now));
      timer = window.setTimeout(sync, day - ((now + offset) % day) + 50);
    };
    sync();
    document.addEventListener('visibilitychange', sync);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);
  return days;
}
