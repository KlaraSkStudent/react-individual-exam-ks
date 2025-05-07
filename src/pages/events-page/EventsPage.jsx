import List from "../../components/list/List";
import { useFetch } from "../../api/useFetch";
import Header from "../../components/header/Header";
import { useNavigate } from "react-router-dom";
import SearchForm from "../../components/searchform/SearchForm";
import { TurquoiseButton } from "../../components-styled/buttons/Button.styles";
import "./EventsPage.css";
import { Skeleton, Stack } from "@mui/material";
import ErrorMsg from "../../components/error-msg/ErrorMsg";

function EventsPage() {
  const navigate = useNavigate();
  const url = "https://santosnr6.github.io/Data/events.json";
  // * Hämtar innehåll från API:et och döper om data till events.
  const { data: events, isLoading, isError } = useFetch(url);

  return (
    <>
      <Header title={"Events"} />
      <section className="page__section">
        {isError && (
          <ErrorMsg
            title={"Oups!"}
            text={"Just nu kan vi inte hitta några event. Testa att ladda om sidan eller försök igen senare ."}
            link={-1}
            btnText={"Tillbaka"}
          />
        )}
        {isLoading && (
          <Stack spacing={2}>
            <Skeleton variant="rounded" width={"100%"} height={80} sx={{ bgcolor: "var(--white-opacity-30)" }} />
            <Skeleton variant="rounded" width={"100%"} height={80} sx={{ bgcolor: "var(--white-opacity-30)" }} />
            <Skeleton variant="rounded" width={"100%"} height={80} sx={{ bgcolor: "var(--white-opacity-30)" }} />
            <Skeleton variant="rounded" width={"100%"} height={80} sx={{ bgcolor: "var(--white-opacity-30)" }} />
            <Skeleton variant="rounded" width={"100%"} height={80} sx={{ bgcolor: "var(--white-opacity-30)" }} />
          </Stack>
        )}

        {!isLoading && !isError ? <SearchForm events={events} /> : null}
        {events && <List events={events}></List>}
        {!isLoading && !isError ? <TurquoiseButton onClick={() => navigate("/orders")}>Till varukorgen</TurquoiseButton> : null}
      </section>
    </>
  );
}

export default EventsPage;
