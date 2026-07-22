import { formatDate } from "../data/events";

// Renders a single purchased ticket as a torn-stub card with a working QR
// scan code linking to the ticket verification portal.
export default function TicketStub({ item, orderId }) {
  const verificationUrl = `${window.location.origin}/verify?orderId=${orderId}&eventTitle=${encodeURIComponent(
    item.eventTitle
  )}&eventDate=${encodeURIComponent(item.eventDate)}&eventVenue=${encodeURIComponent(
    item.eventVenue
  )}&tierName=${encodeURIComponent(item.tierName)}&quantity=${item.quantity}`;

  return (
    <div className="ticket-stub flex overflow-hidden">
      <div className="flex flex-1 flex-col p-6">
        <p className="label-eyebrow">{item.tierName}</p>
        <h3 className="mt-1 font-display text-2xl text-mist">{item.eventTitle}</h3>
        <p className="mt-1 text-sm text-mist-muted">
          {formatDate(item.eventDate)} · {item.eventVenue}
        </p>
        <p className="mt-4 font-mono text-xs text-mist-muted">
          QTY {item.quantity} · ORDER {orderId}
        </p>
      </div>

      <div className="ticket-tear flex w-28 flex-col items-center justify-center gap-2 p-4">
        <a
          href={verificationUrl}
          target="_blank"
          rel="noopener noreferrer"
          title="Click to test/verify ticket scan"
          className="relative flex h-20 w-20 items-center justify-center rounded bg-white p-1 shadow-md transition hover:scale-105 hover:ring-2 hover:ring-spotlight"
        >
          <img
            src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&color=0f0e17&bgcolor=ffffff&data=${encodeURIComponent(
              verificationUrl
            )}`}
            alt="Ticket QR Code"
            className="h-full w-full object-contain"
          />
        </a>
        <span className="font-mono text-[10px] text-mist-muted">SCAN AT DOOR</span>
      </div>
    </div>
  );
}

