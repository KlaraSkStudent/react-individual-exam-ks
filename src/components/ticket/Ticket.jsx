import Barcode from "react-barcode";

function Ticket({ ticket, eventName }) {
  return (
    <li>
      {ticket.uuid}
      {eventName}

      {console.log(ticket)}
      <Barcode value={ticket.uuid} background="none" height={60} />
    </li>
  );
}

export default Ticket;
