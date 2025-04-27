function EventInfo({ event }) {
  return (
    <section className="event-info">
      <h2 className="event-info__artist">{event.name}</h2>
      <div className="event-info__div">
        <span className="event-info__time-date">{event.when.date}</span>
        <span className="event-info__time-date"> kl {event.when.from} - </span>
        <span className="event-info__time-date">{event.when.to}</span>
      </div>
      <p>{event.where}</p>
    </section>
  );
}

export default EventInfo;
