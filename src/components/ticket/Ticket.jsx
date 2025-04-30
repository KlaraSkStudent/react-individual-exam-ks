import Barcode from "react-barcode";

function Ticket({ ticket, event }) {
  console.log(event.when.date);

  return (
    <li>
      <h3>WHAT</h3>
      <h2>{event.name}</h2>
      <h3>WHERE</h3>
      <h4>{event.where}</h4>
      <h3>WHEN</h3>
      <h4>{event.when.date}</h4>
      <h3>FROM</h3>
      <h4>{event.when.from}</h4>
      <h3>TO</h3>
      <h4>{event.when.to}</h4>
      <h3>INFO</h3>
      <h4>
        <span>{`Section: ${ticket.section} `}</span>
        <span>{`Section: ${ticket.seat}`}</span>
        <span>, {`, ${ticket.info}`}</span>
      </h4>

      {console.log(ticket)}
      <Barcode value={ticket.uuid} background="none" height={60} />
    </li>
  );
}

export default Ticket;
