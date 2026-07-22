const QUOTES = [
  {
    quote:
      "Checkout took under a minute and the tickets were in my wallet before the confirmation email even landed.",
    name: "Chidinma A.",
    role: "Aurora Festival, 2025",
  },
  {
    quote:
      "First time a ticket site didn't bury the total price in fees until the last step. Refreshing.",
    name: "Tunde O.",
    role: "Echo Chamber Tour, 2025",
  },
  {
    quote:
      "Sold-out show, got in through the resale queue with zero drama. Would use again.",
    name: "Grace M.",
    role: "Basement Sessions Vol. 3",
  },
];

export default function Testimonials() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <p className="label-eyebrow">Word from the crowd</p>
      <h2 className="mt-2 font-display text-4xl text-mist">WHAT PEOPLE SAY</h2>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {QUOTES.map((q) => (
          <figure key={q.name} className="ticket-stub p-6">
            <blockquote className="text-mist-muted">"{q.quote}"</blockquote>
            <figcaption className="mt-4 font-mono text-xs uppercase tracking-widest text-mist">
              {q.name} <span className="text-mist-muted">— {q.role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
