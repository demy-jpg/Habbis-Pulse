import { useCountdown } from "../hooks/useCountdown";

const UNITS = [
  { key: "days", label: "Days" },
  { key: "hours", label: "Hrs" },
  { key: "minutes", label: "Min" },
  { key: "seconds", label: "Sec" },
];

export default function Countdown({ targetDate }) {
  const time = useCountdown(targetDate);

  return (
    <div className="flex gap-3">
      {UNITS.map((unit) => (
        <div
          key={unit.key}
          className="ticket-stub flex w-16 flex-col items-center py-3"
        >
          <span className="font-mono text-2xl font-bold text-spotlight">
            {String(time[unit.key]).padStart(2, "0")}
          </span>
          <span className="mt-1 font-mono text-[10px] uppercase tracking-widest text-mist-muted">
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  );
}
