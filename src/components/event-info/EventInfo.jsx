import "./EventInfo.css";
import { useLocation } from "react-router-dom";

function EventInfo({ event }) {
  let location = useLocation();

  // * Eventets plats visas endast om användaren befinner sig på sidan för ett enskilt event, alltså en url i stil med event/en-sträng-med-id. Eftersom den url:en ser olika ut varje gång blev det enklare att skriva !== /orders.
  return (
    <section className={`event-info grid-row-1-span-3-columns ${location.pathname === "/orders" && `event-info--order-page`}`}>
      <h2
        className={`event-info__artist heading-2 font-pink ${
          location.pathname === "/orders" && `event-info__artist--order-page heading-3 `
        }`}
      >
        {event.name}
      </h2>
      <div className="event-info__div text-body font-turquoise">
        <span className="event-info__time-date">{event.when.date}</span>
        <span className="event-info__time-date"> kl {event.when.from} - </span>
        <span className="event-info__time-date">{event.when.to}</span>
      </div>

      {location.pathname !== "/orders" && <p className="event-info__location text-body font-white-80-op font-italic">@ {event.where}</p>}
    </section>
  );
}

export default EventInfo;
