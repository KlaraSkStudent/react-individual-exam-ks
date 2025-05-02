import List from "../../components/list/List";
import { useFetch } from "../../api/useFetch";
import Header from "../../components/header/Header";
import ListItem from "../../components/list-item/ListItem";
import { useNavigate } from "react-router-dom";
import SearchForm from "../../components/searchform/SearchForm";
import { TurquoiseButton } from "../../components-styled/buttons/Button.styles";
import { EventsList } from "../../components-styled/lists/List.styles";
import "./EventsPage.css";

function EventsPage() {
  const navigate = useNavigate();
  const url = "https://santosnr6.github.io/Data/events.json";
  // * Hämtar data från API:et och döper om det till events.
  const { data: events, isLoading, isError } = useFetch(url);

  if (isLoading) return <div>Laddar...</div>;

  if (isError) return <div>Error!</div>;

  // * as={"a"} omvandlar den stylade komponenten till en a-tag. A-taggar används för navigation och buttons för när "knappen" gör något mer än att bara navigera (t ex skicka ett formulär, öppna en modal etc.).

  return (
    <>
      <Header title={"Events"} />
      <section className="page__section">
        <SearchForm />
        {/* {events && <List events={events} />} */}

        {events && (
          <EventsList>
            {events.map((event) => {
              return <ListItem key={event.id} event={event} />;
            })}
          </EventsList>
        )}
        {/* <Button variant="contained" sx={{ backgroundColor: "#37AEAB", fontFamily: "Fira Sans" }} onClick={() => navigate("/orders")}>
        Till varukorgen
      </Button> */}

        <TurquoiseButton as={"a"} onClick={() => navigate("/orders")}>
          Till varukorgen styled btn
        </TurquoiseButton>
      </section>
    </>
  );
}

export default EventsPage;
