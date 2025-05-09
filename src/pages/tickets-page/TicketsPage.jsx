import Ticket from "../../components/ticket/Ticket";
import useBookedTicketsStore from "../../stores/useBookedTicketsStore";
import "./TicketsPage.css";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { EffectCards } from "swiper/modules";
import "swiper/css/effect-cards";
import "./TicketsPage.css";
import { useEffect, useState } from "react";
import Fab from "@mui/material/Fab";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";

function TicketsPage() {
  const { bookedTickets } = useBookedTicketsStore();

  const [isMoreThanThreeEvents, setIsMoreThenThreeEvents] = useState(false);

  // * När sidan innehåller fler än 2 ordrar visas en scrollpil.
  useEffect(() => {
    if (bookedTickets.length > 2) {
      setIsMoreThenThreeEvents(true);
    } else {
      setIsMoreThenThreeEvents(false);
    }
  }, [bookedTickets]);

  const handleClick = () => {
    window.scrollBy({
      top: 250,
      behavior: "smooth",
    });
  };

  // * Den dolda H1:an är till för att hjälpa skärmläsare och därmed öka tillgängligheten.
  // * Ordernr och orderdatum har lagt till för att kunna skilja mellan olika bokningar till samma event.
  return (
    <>
      <h1 className="sr-only">Where Is's @</h1>
      <section className="page-section tickets-page flex flex--column">
        {isMoreThanThreeEvents && (
          <Fab
            size="small"
            aria-label="Scroll down"
            onClick={handleClick}
            sx={{ position: "fixed", left: "90%", bottom: "10%", zIndex: 1, transform: "translateX(-50%)" }}
          >
            <ArrowDownwardIcon />
          </Fab>
        )}
        {bookedTickets &&
          bookedTickets.map((event) => (
            <ul key={event.orderId}>
              <h2 className="subtitle-4 font-white tickets-page__title">
                Orderdatum: {event.orderTimeStamp}, bokningsnummer: {event.orderId}
              </h2>

              <Swiper effect={"cards"} modules={[EffectCards]} grabCursor="true" className="tickets-page__swiper">
                {event.tickets.map((ticket) => (
                  <SwiperSlide key={ticket.uuid}>
                    <Ticket ticket={ticket} event={event} eventLocation={event.where} eventTime={event.when} />
                  </SwiperSlide>
                ))}
              </Swiper>
            </ul>
          ))}
      </section>
    </>
  );
}

export default TicketsPage;
