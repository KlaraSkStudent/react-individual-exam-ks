import ListItem from "../list-item/ListItem";
import "./List.css";

function List({ events }) {
  return (
    <>
      {events && (
        <ul className="list">
          {events.map((event) => {
            return <ListItem key={event.id} event={event} />;
          })}
        </ul>
      )}
    </>
  );
}

export default List;
