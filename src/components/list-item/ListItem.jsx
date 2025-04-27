import { Link } from "react-router-dom";

function ListItem({ event }) {
  return (
    <li className="list-item">
      <Link to={`/event/${event.id}`}>
        <p className="list-item__date">{event.when.date}</p>
        <div className="list-item__info-div">
          <h2 className="list-item__subtitle">{event.name}</h2>
          <p className="list-item__location">{event.where}</p>
          <p className="list-item__from"> {event.when.from}</p>
          <p className="list-item__to">{event.when.to}</p>
        </div>
        <p className="list-item__price">{event.price}</p>
      </Link>
    </li>
  );
}

export default ListItem;
