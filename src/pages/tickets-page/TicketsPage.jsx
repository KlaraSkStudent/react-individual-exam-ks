import Ticket from "../../components/ticket/Ticket";
import List from "../../components/list/List";
import useBookedTicketsStore from "../../stores/useBookedTicketsStore";
import { TicketsList } from "../../components-styled/lists/List.styles";
import "./TicketsPage.css";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "./TicketsPage.css";

function TicketsPage() {
  const { bookedTickets } = useBookedTicketsStore();

  return (
    <section className=" tickets-page flex flex--column">
      {bookedTickets &&
        bookedTickets.map((event) => (
          <TicketsList key={event.id}>
            <h2 className="heading-2 font-white">{event.name}</h2>
            <Swiper effect="cards" grabCursor="true" slidesPerView={1.15}>
              {event.tickets.map((ticket) => (
                <SwiperSlide key={ticket.uuid}>
                  <Ticket ticket={ticket} event={event} eventLocation={event.where} eventTime={event.when} />
                </SwiperSlide>
              ))}
            </Swiper>
          </TicketsList>
        ))}
    </section>
  );
}

export default TicketsPage;
