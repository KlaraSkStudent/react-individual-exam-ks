import Ticket from "../../components/ticket/Ticket";
import List from "../../components/list/List";
import useBookedTicketsStore from "../../stores/useBookedTicketsStore";
import { StyledList, TicketsList } from "../../components-styled/lists/List.styles";

function TicketsPage() {
  const { bookedTickets } = useBookedTicketsStore();

  return (
    <section className="page page--gradient">
      {bookedTickets &&
        bookedTickets.map((event) => (
          <TicketsList key={event.id}>
            {event.name}
            {event.tickets.map((ticket) => (
              <TicketsList key={ticket.uuid}>
                <Ticket ticket={ticket} eventName={event.name} />
              </TicketsList>
            ))}
          </TicketsList>
        ))}
    </section>
  );
}

export default TicketsPage;
