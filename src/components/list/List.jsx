import { useEffect } from "react";
import ListItem from "../list-item/ListItem";
import Ticket from "../ticket/Ticket";
import "./List.css";

// ... testar att använda stylade komponenter istället. Sparar den här komponenten ett tag ifall jag vill gå tillbaka till den här lösningen.
function List({ events, event, ticketsArr }) {
  return (
    <>
      {events && (
        <ul className="list">
          {events.map((event) => {
            return <ListItem key={event.id} event={event} />;
          })}
        </ul>
      )}

      {event && (
        <ul className="tickets-list">
          {/* {event.map(
            (ticketsArr) => {
              return console.log(ticketsArr);
            }

            //(

            // <ul>
            //   {ticketsArr.map((ticket) => (
            //     <Ticket key={ticket.uuid} ticket={ticket}></Ticket>
            //   ))}
            // </ul>
            //)
          )} */}

          {/* {event.map((ticket) => {
            return <Ticket key={ticket.uuid} ticket={ticket}></Ticket>;
          })} */}
        </ul>
      )}

      {ticketsArr && <ul className="tickets-arr-list"></ul>}
    </>
  );
}

export default List;
