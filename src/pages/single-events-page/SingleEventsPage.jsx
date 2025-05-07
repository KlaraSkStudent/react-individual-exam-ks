import { useParams } from "react-router-dom";
import Header from "../../components/header/Header";
import { useState, useEffect } from "react";
import { useFetch } from "../../api/useFetch";
import EventInfo from "../../components/event-info/EventInfo";
import TicketCounter from "../../components/ticket-counter/TicketCounter";
import { TurquoiseButton } from "../../components-styled/buttons/Button.styles";
import { useNavigate } from "react-router-dom";
import "./SingleEventsPage.css";
import ErrorMsg from "../../components/error-msg/ErrorMsg";
import { Skeleton, Stack } from "@mui/material";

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

  // * TicketCounter finns i två varianter. Propen isSingleEvent visar att användaren har klickat på ett event och ska visa sidan med ytterligare eventinfo. När isSingleEvent är true renderas totalpris högst upp i "griden". På ordersidan kommer komponenten EventInfo att renderas istället.
  return (
    <>
      <Header title={"Event"} />
      <section className="page__section">
        {isLoading && (
          <Stack spacing={2} sx={{ alignItems: "center" }}>
            <Skeleton variant="rounded" width={"80%"} height={70} sx={{ bgcolor: "var(--white-opacity-30)" }} />
            <Skeleton variant="rounded" width={"50%"} height={180} sx={{ bgcolor: "var(--white-opacity-30)" }} />
            <Skeleton variant="rounded" width={"100%"} height={50} sx={{ bgcolor: "var(--white-opacity-30)" }} />
            <Skeleton variant="rounded" width={"100%"} height={50} sx={{ bgcolor: "var(--white-opacity-30)" }} />
          </Stack>
        )}
        {isError && (
          <ErrorMsg
            title={"Aj då!"}
            text={"Det gick tyvärr inte att hitta det du sökte efter. Försök igen!"}
            link={-1}
            btnText={"Tillbaka"}
          />
        )}
        {activeEvent && (
          <>
            <p className="text-body font-white-80-op font-italic">You are about to score some tickets to</p>
            <EventInfo event={activeEvent} />
            <TicketCounter isSingleEventPage={true} event={activeEvent} />
            <TurquoiseButton onClick={() => navigate("/orders")}>Till varukorgen</TurquoiseButton>
            <TurquoiseButton $variant="outline" onClick={() => navigate("/events")}>
              Hitta fler events
            </TurquoiseButton>
          </>
        )}
      </section>
    </>
  );
}

export default SingleEventsPage;
