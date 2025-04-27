import { useParams } from "react-router-dom";
import Header from "../../components/header/Header";
import { useState, useEffect } from "react";
import { useFetch } from "../../hooks/useFetch";
import EventInfo from "../../components/event-info/EventInfo";
import TicketCounter from "../../components/ticket-counter/TicketCounter";

function SingleEventsPage() {
  const { id } = useParams();
  const [activeEvent, setActiveEvent] = useState(null);
  const url = "https://santosnr6.github.io/Data/events.json";
  // * Hämtar data från API:et och döper om det till events.
  const { data: events, isLoading, isError } = useFetch(url);

  useEffect(() => {
    const clickedEvent = events.find((element) => element.id === id);
    console.log(clickedEvent);
    setActiveEvent(clickedEvent);
  }, [events]);

  return (
    <section className="page">
      <Header title={"Event"} />
      <p className="event__intro">You are about to score some tickets to</p>
      {activeEvent && <EventInfo event={activeEvent} />}
      {activeEvent && <TicketCounter event={activeEvent} />}
    </section>
  );
}

export default SingleEventsPage;
