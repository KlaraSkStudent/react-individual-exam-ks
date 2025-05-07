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
import { Box } from "@mui/material";

function TicketsPage() {
  const { bookedTickets } = useBookedTicketsStore();

  const [isMoreThanThreeEvents, setIsMoreThenThreeEvents] = useState(false);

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

  // * Komponenten Box från MUI används för att wrappa ett element som man vill styla fritt. I det här fallet används Box för att kunna sätta position fixed på scrollknappen.
  return (
    <>
      <h1 className="sr-only">Where Is's @</h1>
      <section className="page-section tickets-page flex flex--column">
        {isMoreThanThreeEvents && (
          <Box className="tickets-page__scrollbtn">
            <Fab size="small" aria-label="Scroll down" onClick={handleClick}>
              <ArrowDownwardIcon />
            </Fab>
          </Box>
        )}
        {bookedTickets &&
          bookedTickets.map((event) => (
            <ul key={event.orderId}>
              <h2 className="subtitle-4 font-white tickets-page__title">
                Orderdatum: {event.orderTimeStamp} Bokningsnummer: {event.orderId}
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
