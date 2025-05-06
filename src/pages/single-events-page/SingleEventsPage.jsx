import { useParams } from "react-router-dom";
import Header from "../../components/header/Header";
import { useState, useEffect } from "react";
import { useFetch } from "../../api/useFetch";
import EventInfo from "../../components/event-info/EventInfo";
import TicketCounter from "../../components/ticket-counter/TicketCounter";
import { TurquoiseButton } from "../../components-styled/buttons/Button.styles";
import { useNavigate } from "react-router-dom";
import "./SingleEventsPage.css";

function SingleEventsPage() {
  const { id } = useParams();
  const [activeEvent, setActiveEvent] = useState(null);
  const url = "https://santosnr6.github.io/Data/events.json";
  // * Hämtar data från API:et och döper om det till events.
  const { data: events, isLoading, isError } = useFetch(url);
  const navigate = useNavigate();

  useEffect(() => {
    const clickedEvent = events.find((element) => element.id === id);

    setActiveEvent(clickedEvent);
  }, [events]);

  if (isLoading) return <div>Laddar...</div>;

  if (isError) return <div>Error!</div>;

  // * TicketCounter finns i två varianter. Propen isSingleEvent visar att användaren har klickat på ett event och ska visa sidan med ytterligare eventinfo. När isSingleEvent är true renderas totalpris högst upp i "griden". På ordersidan kommer komponenten EventInfo att renderas istället.
  return (
    <section className="page__section">
      <Header title={"Event"} />
      <p className="text-body font-white-80-op font-italic">You are about to score some tickets to</p>
      {activeEvent && <EventInfo event={activeEvent} />}

      {activeEvent && <TicketCounter isSingleEventPage={true} event={activeEvent} />}
      <TurquoiseButton onClick={() => navigate("/orders")}>Till varukorgen</TurquoiseButton>
      <TurquoiseButton variant="outline" onClick={() => navigate("/events")}>
        Hitta fler events
      </TurquoiseButton>
    </section>
  );
}

export default SingleEventsPage;
