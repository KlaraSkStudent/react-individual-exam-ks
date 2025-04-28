import useCartStore from "../../stores/useCartStore";
import { useEffect } from "react";
import Ticket from "../../components/ticket/Ticket";
import List from "../../components/list/List";

function TicketsPage() {
  const { cart } = useCartStore();

  useEffect(() => {}, [cart]);
  // ... Här slutade jag för dagen. Funderar på om jag ska återanvända List och kombinera med ticket på något vis.
  const createTickets = () => {
    cart.map((event) => {
      console.log(event.tickets);
      // <List events={cart.tickets} />
      <Ticket ticket={event.tickets} />;
    });
  };

  return <section className="page page--gradient">{createTickets()}</section>;
}

export default TicketsPage;
