import { Link, useParams } from "react-router-dom";
import TicketSelector from "../components/TicketSelector";
import { getEventById, formatDate } from "../data/events";

export default function EventDetails() {
  const { eventId } = useParams();
  const event = getEventById(eventId);

  if (!event) {
    return (
      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="font-display text-3xl text-mist">Event not found</h1>
        <p className="mt-2 text-mist-muted">It may have sold out its run and been retired.</p>
        <Link to="/events" className="btn-primary mt-6 inline-flex">
          Back to events
        </Link>
      </section>
    );
  }

  return (
    <article>
      <div className="relative z-0 h-72 w-full overflow-hidden sm:h-96">
        <img src={event.image} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-night via-night/40 to-transparent" />
      </div>

      <div className="mx-auto mt-12 max-w-6xl px-6 pb-20 relative z-10">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="md:col-span-2">
            <span className="rounded-full bg-night-card px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-marquee">
              {event.category}
            </span>
            <h1 className="mt-4 font-display text-4xl text-mist sm:text-5xl">
              {event.title}
            </h1>
            <p className="mt-2 text-mist-muted">
              {formatDate(event.date)} · Doors {event.time} · {event.venue}, {event.city}
            </p>

            <p className="mt-6 max-w-2xl text-mist-muted">{event.blurb}</p>

            <div className="mt-8">
              <p className="label-eyebrow">Lineup</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {event.lineup.map((act) => (
                  <li
                    key={act}
                    className="rounded-full border border-night-line px-4 py-1.5 text-sm text-mist"
                  >
                    {act}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-12">
              <p className="label-eyebrow">Tickets</p>
              <h2 className="mb-6 mt-2 font-display text-2xl text-mist">
                CHOOSE YOUR TIER
              </h2>
              <TicketSelector event={event} />
            </div>
          </div>

          <aside className="ticket-stub h-fit p-6">
            <p className="label-eyebrow">Venue</p>
            <h3 className="mt-2 font-display text-xl text-mist">{event.venue}</h3>
            <p className="mt-1 text-sm text-mist-muted">{event.city}</p>

            <div className="my-6 border-t border-dashed border-night-line" />

            <p className="label-eyebrow">Starting from</p>
            <p className="mt-1 font-mono text-3xl text-spotlight">
              ${Math.min(...event.tiers.map((t) => t.price))}
            </p>
          </aside>
        </div>
      </div>
    </article>
  );
}
