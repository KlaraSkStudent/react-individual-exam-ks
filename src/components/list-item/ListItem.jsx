import { Link } from "react-router-dom";
import "./ListItem.css";
import { useEffect } from "react";

function ListItem({ event }) {
  // * Delar datumsträngen delar, tar bort mellanrum och sätter allt i versaler.
  const divideDateString = (startvalue, stopvalue) => {
    return event.when.date.slice(startvalue, stopvalue).trim().toUpperCase();
  };

  return (
    <li className="list-item">
      <Link className=" flex list-item__link" to={`/event/${event.id}`}>
        <div className="grid grid--center list-item__date-div">
          <div className="flex flex--column list-item__date-inner-div">
            <span className="list-item__date">{divideDateString(0, 2)}</span>
            <span className="list-item__date">{divideDateString(2)}</span>
          </div>
        </div>
        <div className="list-item__info-div flex">
          <div className="list-item__info-div-inner flex flex--column">
            <h2 className="list-item__subtitle">{event.name}</h2>
            <p className="list-item__location">{event.where}</p>
            <div>
              <span className="list-item__from"> {event.when.from}</span>
              <span className="list-item__to">{event.when.to}</span>
            </div>
          </div>
          <p className="list-item__price">{event.price}</p>
        </div>
      </Link>
    </li>
  );
}

export default ListItem;
