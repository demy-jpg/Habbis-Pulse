import { Link } from "react-router-dom";
import Countdown from "./Countdown";
import { formatDate } from "../data/events";
import { useEvents } from "../hooks/useEvents";

export default function Hero() {
  const { events } = useEvents();
  const nextEvent = [...events].sort((a, b) => new Date(a.date) - new Date(b.date))[0];

  return (
    <section className="relative overflow-hidden bg-stage-glow">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-2 md:items-center md:py-28">
        <div>
          <p className="label-eyebrow">Live tickets, no markup surprises</p>
          <h1 className="mt-4 font-display text-5xl leading-[0.95] text-mist sm:text-6xl md:text-7xl">
            FEEL IT
            <br />
            <span className="text-spotlight">FROM ROW ONE.</span>
          </h1>
          <p className="mt-6 max-w-md text-mist-muted">
            Habbis Pulse books you straight into the room — festivals, club nights,
            arena tours and the small acoustic sets you'll brag about later.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/events" className="btn-primary">
              Browse events
            </Link>
            <a href="#next-up" className="btn-secondary">
              See what's next
            </a>
          </div>
        </div>

        <div id="next-up" className="ticket-stub p-6">
          <p className="label-eyebrow">Next up</p>
          <h3 className="mt-2 font-display text-3xl text-mist">{nextEvent.title}</h3>
          <p className="mt-1 text-sm text-mist-muted">
            {formatDate(nextEvent.date)} · {nextEvent.venue}, {nextEvent.city}
          </p>

          <div className="my-6 border-t border-dashed border-night-line" />

          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-mist-muted">
            Doors open in
          </p>
          <Countdown targetDate={`${nextEvent.date}T${nextEvent.time}:00`} />

          <Link
            to={`/events/${nextEvent.id}`}
            className="mt-6 inline-block text-sm font-semibold text-spotlight hover:underline"
          >
            Get tickets →
          </Link>
        </div>
      </div>
    </section>
  );
}
