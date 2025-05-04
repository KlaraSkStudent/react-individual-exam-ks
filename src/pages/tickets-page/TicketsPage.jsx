import Ticket from "../../components/ticket/Ticket";
import useBookedTicketsStore from "../../stores/useBookedTicketsStore";
import "./TicketsPage.css";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

import { EffectCards } from "swiper/modules";
import "swiper/css/effect-cards";

import "./TicketsPage.css";

function TicketsPage() {
  const { bookedTickets } = useBookedTicketsStore();

  return (
    <section className=" tickets-page flex flex--column">
      {bookedTickets &&
        bookedTickets.map((event) => (
          <ul key={event.id}>
            <h2 className="subtitle-3 font-white tickets-page__title">{event.name}</h2>
            <Swiper effect={"cards"} modules={[EffectCards]} grabCursor="true" slidesPerView={1.55}>
              {event.tickets.map((ticket) => (
                <SwiperSlide key={ticket.uuid}>
                  <Ticket ticket={ticket} event={event} eventLocation={event.where} eventTime={event.when} />
                </SwiperSlide>
              ))}
            </Swiper>
          </ul>
        ))}
    </section>
  );
}

export default TicketsPage;
