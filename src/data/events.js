// In production, this file would be replaced by calls to a real API
// (e.g. `fetch('/api/events')`). Keeping it as a static module makes the
// whole app runnable with zero backend for demos, and gives every component
// a single, typed shape to work against.

export const CATEGORIES = ["All", "Festival", "Club Night", "Concert", "Acoustic"];

export const EVENTS = [
  {
    id: "aurora-fest-2026",
    title: "Aurora Festival",
    category: "Festival",
    date: "2026-09-12",
    time: "16:00",
    venue: "Riverside Park",
    city: "Lagos",
    image:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?q=80&w=1200&auto=format&fit=crop",
    blurb:
      "Three stages, twenty acts, one weekend. Aurora closes out the summer with the loudest lineup yet.",
    lineup: ["Neon Tide", "Half Light", "Kessa", "The Drift"],
    tiers: [
      { id: "ga", name: "General Admission", price: 45, perks: ["Festival entry", "Access to all stages"] },
      { id: "vip", name: "VIP", price: 120, perks: ["Front-of-stage viewing", "VIP lounge", "Free drink token"] },
      { id: "backstage", name: "Backstage", price: 260, perks: ["Meet & greet", "All VIP perks", "Backstage tour"] },
    ],
  },
  {
    id: "midnight-static",
    title: "Midnight Static",
    category: "Club Night",
    date: "2026-08-02",
    time: "22:00",
    venue: "The Warehouse",
    city: "Lagos",
    image:
      "https://images.unsplash.com/photo-1493676304819-0d7a8d026dcf?q=80&w=1200&auto=format&fit=crop",
    blurb:
      "A late-night set from the city's most requested DJ collective. Doors at 10, no re-entry.",
    lineup: ["DJ Kess", "Bloom Bloom", "Static Youth"],
    tiers: [
      { id: "ga", name: "General Admission", price: 20, perks: ["Club entry", "Coat check"] },
      { id: "vip", name: "VIP Table", price: 150, perks: ["Reserved table for 4", "Bottle service credit"] },
    ],
  },
  {
    id: "lower-strings",
    title: "Lower Strings: An Acoustic Evening",
    category: "Acoustic",
    date: "2026-07-28",
    time: "19:30",
    venue: "The Green Room",
    city: "Lagos",
    image:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=1200&auto=format&fit=crop",
    blurb:
      "An intimate, seated set built for a room of two hundred. Bring someone you like.",
    lineup: ["Ada Bello", "The Hollow Pines"],
    tiers: [
      { id: "seated", name: "Seated", price: 35, perks: ["Reserved seat", "Programme booklet"] },
      { id: "front-row", name: "Front Row", price: 65, perks: ["Rows A–C", "Post-show meet & greet"] },
    ],
  },
  {
    id: "echo-chamber-tour",
    title: "Echo Chamber World Tour",
    category: "Concert",
    date: "2026-10-03",
    time: "20:00",
    venue: "Eko Convention Centre",
    city: "Lagos",
    image:
      "https://images.unsplash.com/photo-1521337581100-8ca9a73a5f79?q=80&w=1200&auto=format&fit=crop",
    blurb:
      "Their first arena run in four years. Full production, full band, full volume.",
    lineup: ["Echo Chamber"],
    tiers: [
      { id: "ga", name: "General Admission", price: 55, perks: ["Standing floor access"] },
      { id: "reserved", name: "Reserved Seating", price: 90, perks: ["Assigned seat", "Merch discount code"] },
      { id: "vip", name: "VIP Package", price: 220, perks: ["Early entry", "Soundcheck viewing", "Tour poster"] },
    ],
  },
  {
    id: "salt-and-light",
    title: "Salt & Light",
    category: "Festival",
    date: "2026-11-14",
    time: "14:00",
    venue: "Tarkwa Bay",
    city: "Lagos",
    image:
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=1200&auto=format&fit=crop",
    blurb:
      "A beach-side day festival with sunset sets and a sound system built for open air.",
    lineup: ["Coastline", "Femi & The Tide", "Warm Static"],
    tiers: [
      { id: "ga", name: "General Admission", price: 30, perks: ["Festival entry", "Boat shuttle included"] },
      { id: "vip", name: "VIP Cabana", price: 140, perks: ["Private cabana", "Dedicated bar"] },
    ],
  },
  {
    id: "basement-sessions",
    title: "Basement Sessions Vol. 4",
    category: "Club Night",
    date: "2026-08-21",
    time: "23:00",
    venue: "Under/Ground",
    city: "Lagos",
    image:
      "https://images.unsplash.com/photo-1571266028243-d220c9e5f6b1?q=80&w=1200&auto=format&fit=crop",
    blurb:
      "Strictly underground. Capacity 300. Tickets have sold out within a day for three volumes running.",
    lineup: ["Rue", "Nightcrawler", "Ada Bello (DJ set)"],
    tiers: [{ id: "ga", name: "General Admission", price: 25, perks: ["Club entry"] }],
  },
];

export function getStoredEvents() {
  const stored = localStorage.getItem("habbispulse.events");
  if (!stored) {
    localStorage.setItem("habbispulse.events", JSON.stringify(EVENTS));
    return EVENTS;
  }
  return JSON.parse(stored);
}

export function saveEvent(event) {
  const events = getStoredEvents();
  const idx = events.findIndex((e) => e.id === event.id);
  if (idx > -1) {
    events[idx] = event;
  } else {
    events.push(event);
  }
  localStorage.setItem("habbispulse.events", JSON.stringify(events));
  window.dispatchEvent(new Event("habbis-events-updated"));
}

export function getEventById(id) {
  const events = getStoredEvents();
  return events.find((e) => e.id === id);
}

export function formatDate(dateStr) {
  const d = new Date(`${dateStr}T00:00:00`);
  return d.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

