import { useState, useEffect } from "react";
import { getStoredEvents, saveEvent } from "../data/events";

export function useEvents() {
  const [events, setEvents] = useState(() => getStoredEvents());

  useEffect(() => {
    function handleUpdate() {
      setEvents(getStoredEvents());
    }

    window.addEventListener("habbis-events-updated", handleUpdate);
    return () => {
      window.removeEventListener("habbis-events-updated", handleUpdate);
    };
  }, []);

  return {
    events,
    addEvent: saveEvent,
  };
}
