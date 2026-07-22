import { useEffect, useState } from "react";

function getTimeParts(targetDate) {
  const total = Math.max(0, new Date(targetDate).getTime() - Date.now());
  return {
    total,
    days: Math.floor(total / (1000 * 60 * 60 * 24)),
    hours: Math.floor((total / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((total / (1000 * 60)) % 60),
    seconds: Math.floor((total / 1000) % 60),
  };
}

// Ticks once a second and returns the remaining time until `targetDate`.
// Used by <Countdown /> for the hero's "next event" clock.
export function useCountdown(targetDate) {
  const [time, setTime] = useState(() => getTimeParts(targetDate));

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeParts(targetDate)), 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  return time;
}
