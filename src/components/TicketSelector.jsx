import { useState } from "react";
import { useCart } from "../context/CartContext";

export default function TicketSelector({ event }) {
  const { addTicket } = useCart();
  const [quantities, setQuantities] = useState(() =>
    Object.fromEntries(event.tiers.map((t) => [t.id, 0]))
  );
  const [confirmedTier, setConfirmedTier] = useState(null);

  function setQty(tierId, next) {
    setQuantities((prev) => ({ ...prev, [tierId]: Math.max(0, Math.min(8, next)) }));
  }

  function handleAdd(tier) {
    const quantity = quantities[tier.id];
    if (quantity === 0) return;
    addTicket(event, tier, quantity);
    setConfirmedTier(tier.id);
    setQty(tier.id, 0);
    setTimeout(() => setConfirmedTier(null), 2000);
  }

  return (
    <div className="flex flex-col gap-4">
      {event.tiers.map((tier) => (
        <div
          key={tier.id}
          className="ticket-stub flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <h4 className="font-display text-xl text-mist">{tier.name}</h4>
            <ul className="mt-1 space-y-0.5 text-sm text-mist-muted">
              {tier.perks.map((perk) => (
                <li key={perk}>· {perk}</li>
              ))}
            </ul>
            <p className="mt-2 font-mono text-lg text-spotlight">${tier.price}</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center rounded-stub border border-night-line">
              <button
                type="button"
                onClick={() => setQty(tier.id, quantities[tier.id] - 1)}
                className="px-3 py-2 text-lg text-mist-muted hover:text-spotlight"
                aria-label={`Decrease ${tier.name} quantity`}
              >
                −
              </button>
              <span className="w-8 text-center font-mono">{quantities[tier.id]}</span>
              <button
                type="button"
                onClick={() => setQty(tier.id, quantities[tier.id] + 1)}
                className="px-3 py-2 text-lg text-mist-muted hover:text-spotlight"
                aria-label={`Increase ${tier.name} quantity`}
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleAdd(tier)}
              disabled={quantities[tier.id] === 0}
              className="btn-primary px-5 py-2"
            >
              {confirmedTier === tier.id ? "Added ✓" : "Add"}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
