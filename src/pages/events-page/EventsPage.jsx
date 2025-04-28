import List from "../../components/list/List";
import { useFetch } from "../../hooks/useFetch";
import Header from "../../components/header/Header";
import Button from "@mui/material/Button";

import { useNavigate } from "react-router-dom";
import SearchForm from "../../components/searchform/SearchForm";
import { TurquoiseButton } from "../../components/Button/Button.styles";

function EventsPage() {
  const navigate = useNavigate();
  const url = "https://santosnr6.github.io/Data/events.json";
  // * Hämtar data från API:et och döper om det till events.
  const { data: events, isLoading, isError } = useFetch(url);

  if (isLoading) return <div>Laddar...</div>;

  if (isError) return <div>Error!</div>;

  return (
    <section className="page">
      <Header title={"Events"} />
      <SearchForm />
      {events && <List events={events} />}
      {/* <Button variant="contained" sx={{ backgroundColor: "#37AEAB", fontFamily: "Fira Sans" }} onClick={() => navigate("/orders")}>
        Till varukorgen
      </Button> */}
      <TurquoiseButton as={"a"} onClick={() => navigate("/orders")}>
        Till varukorgen styled btn
      </TurquoiseButton>
    </section>
  );
}

export default EventsPage;
