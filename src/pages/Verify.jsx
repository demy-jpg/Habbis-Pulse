import { useLocation, Link } from "react-router-dom";

export default function Verify() {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);

  const orderId = searchParams.get("orderId") || "HP-UNKNOWN";
  const eventTitle = searchParams.get("eventTitle") || "Special Event";
  const eventDate = searchParams.get("eventDate") || "";
  const eventVenue = searchParams.get("eventVenue") || "";
  const tierName = searchParams.get("tierName") || "General Admission";
  const quantity = searchParams.get("quantity") || "1";

  // Format the date if present
  const formattedDate = eventDate
    ? new Date(eventDate).toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "Date not specified";

  return (
    <section className="relative mx-auto flex max-w-lg flex-col items-center px-6 py-16 text-center">
      {/* Background Stage Glow Effect */}
      <div className="absolute inset-x-0 top-0 -z-10 h-80 bg-stage-glow opacity-80" />

      {/* Verification Card */}
      <div className="w-full rounded-2xl border border-night-line bg-night-surface/60 p-8 shadow-2xl backdrop-blur-md">
        {/* Animated Checkmark Badge */}
        <div className="relative mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
          <div className="absolute inset-0 animate-ping rounded-full bg-emerald-400/20 opacity-75" />
          <svg
            className="relative h-12 w-12"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={3}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <div className="mt-6">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
            Habbis Pulse Secure Scan
          </span>
          <h1 className="mt-2 font-display text-4xl text-mist">TICKET VERIFIED</h1>
          <p className="mt-1 text-sm text-mist-muted">
            Secure check-in successful. Access granted.
          </p>
        </div>

        {/* Ticket details list */}
        <div className="mt-8 border-t border-night-line pt-6 text-left">
          <div className="space-y-4">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-mist-muted">
                Event
              </span>
              <p className="font-display text-xl text-mist">{eventTitle}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-mist-muted">
                  Date
                </span>
                <p className="text-sm font-medium text-mist">{formattedDate}</p>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-mist-muted">
                  Venue
                </span>
                <p className="text-sm font-medium text-mist">{eventVenue}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-mist-muted">
                  Tier
                </span>
                <p className="text-sm font-medium text-mist">{tierName}</p>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-mist-muted">
                  Quantity
                </span>
                <p className="text-sm font-medium text-mist">
                  {quantity} {parseInt(quantity, 10) === 1 ? "ticket" : "tickets"}
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-3 text-center">
              <span className="font-mono text-xs font-semibold text-emerald-400">
                ORDER ID: {orderId}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-10 flex flex-col gap-3 w-full sm:flex-row sm:justify-center">
        <Link to="/" className="btn-primary px-8">
          Back to Homepage
        </Link>
        <Link to="/events" className="btn-secondary px-8">
          Browse Events
        </Link>
      </div>
    </section>
  );
}
