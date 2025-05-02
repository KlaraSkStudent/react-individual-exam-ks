import Barcode from "react-barcode";
import "./Ticket.css";

function Ticket({ ticket, event }) {
  return (
    <li className="ticket flex flex--column">
      <h3 className="ticket__subtitle ticket__padding-left subtitle-4 font-grey-40-op ">WHAT</h3>
      <h2 className="ticket__artist ticket__padding-left title-3 font-pink">{event.name}</h2>

      <div className="ticket__where-div ticket__border-top ">
        <h3 className="ticket__subtitle ticket__padding-left subtitle-4 font-grey-40-op ">WHERE</h3>
        <h4 className="ticket__about ticket__padding-left text-body font-grey-70-op">{event.where}</h4>
      </div>

      <div className="ticket__when-div flex ticket__border-top">
        <div className="ticket__when-div-date ticket__padding-left ">
          <h3 className="ticket__subtitle subtitle-4 font-grey-40-op">WHEN</h3>
          <h4 className="ticket__about text-body font-grey-70-op ">{event.when.date}</h4>
        </div>

        <div className="ticket__when-div-from ticket__border-left">
          <h3 className="ticket__subtitle subtitle-4 font-grey-40-op">FROM</h3>
          <h4 className="ticket__about text-body font-grey-70-op">{event.when.from}</h4>
        </div>

        <div className="ticket__when-div-to ticket__border-left">
          <h3 className="ticket__subtitle subtitle-4 font-grey-40-op ">TO</h3>
          <h4 className="ticket__about text-body font-grey-70-op">{event.when.to}</h4>
        </div>
      </div>
      <div className="ticket__seat-div ticket__border-top ticket__padding-left ">
        <h3 className="ticket__subtitle subtitle-4 font-grey-40-op">INFO</h3>
        <h4 className="ticket__seat-title text-body font-grey-70-op">
          <span className="ticket__seat">{`Section: ${ticket.section} `}</span>
          <span className="ticket__seat">{`Seat: ${ticket.seat}`}</span>
          <span className="ticket__seat">{`, ${ticket.info}`}</span>
        </h4>
      </div>

      <Barcode className="ticket__barcode" value={ticket.uuid} displayValue={false} background="none" height={55} />
      <span className="ticket__uuid subtitle-4 font-grey-70-op">{ticket.uuid}</span>
    </li>
  );
}

export default Ticket;
