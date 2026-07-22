import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import TicketStub from "../components/TicketStub";

const DEMO_ORDER = {
  id: "HP-DEMO123",
  email: "demo@habbispulse.com",
  items: [
    {
      key: "demo-item-1",
      eventTitle: "Neon Dreams Festival",
      eventDate: "2026-10-24T18:00:00.000Z",
      eventVenue: "The Warehouse",
      tierName: "VIP Pass",
      quantity: 2,
    },
  ],
};

export default function Confirmation() {
  const [order, setOrder] = useState(undefined); // undefined = loading, null = none found

  useEffect(() => {
    const raw = sessionStorage.getItem("habbispulse.lastOrder");
    setOrder(raw ? JSON.parse(raw) : DEMO_ORDER);
  }, []);

  if (order === undefined) return null;

  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <p className="label-eyebrow">Order confirmed</p>
      <h1 className="mt-2 font-display text-4xl text-mist sm:text-5xl">
        YOU'RE IN.
      </h1>
      <p className="mt-3 text-mist-muted">
        A copy of these tickets was sent to <span className="text-mist">{order.email}</span>.
        Order <span className="font-mono text-spotlight">{order.id}</span>.
      </p>

      <div className="mt-10 flex flex-col gap-6">
        {order.items.map((item) => (
          <TicketStub key={item.key} item={item} orderId={order.id} />
        ))}
      </div>

      <div className="mt-10 flex gap-4">
        <Link to="/events" className="btn-primary">
          Find another event
        </Link>
        <Link to="/" className="btn-secondary">
          Back home
        </Link>
      </div>
    </section>
  );
}
