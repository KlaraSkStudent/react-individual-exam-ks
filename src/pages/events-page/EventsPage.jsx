import List from "../../components/list/List";
import { useFetch } from "../../api/useFetch";
import Header from "../../components/header/Header";
import { useNavigate } from "react-router-dom";
import SearchForm from "../../components/searchform/SearchForm";
import { TurquoiseButton } from "../../components-styled/buttons/Button.styles";

import "./EventsPage.css";

function EventsPage() {
  const navigate = useNavigate();
  const url = "https://santosnr6.github.io/Data/events.json";
  // * Hämtar innehåll från API:et och döper om data till events.
  const { data: events, isLoading, isError } = useFetch(url);

  if (isLoading) return <div>Laddar...</div>;

  if (isError) return <div>Error!</div>;

  return (
    <>
      <Header title={"Events"} />
      <section className="page__section">
        <SearchForm events={events} />
        {events && <List events={events}></List>}
        <TurquoiseButton onClick={() => navigate("/orders")}>Till varukorgen</TurquoiseButton>
      </section>
    </>
  );
}

export default EventsPage;
