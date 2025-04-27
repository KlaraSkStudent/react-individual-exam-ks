import { Outlet } from "react-router-dom";
import Navigation from "../components/navigation/Navigation";
import { Paper } from "@mui/material";
import { useFetch } from "../hooks/useFetch";
import { useEffect } from "react";

// * Paper blir som en yta som klistras längst ned med specifik styling, alltså fixed bottom 0
function RootLayout() {
  const url = "https://santosnr6.github.io/Data/events.json";
  const { data, isLoading, isError } = useFetch(url);

  useEffect(() => {
    console.log(data);
  }, [data]);
  return (
    <div className="page">
      <main>
        <Outlet context={data} />
      </main>

      <Paper sx={{ width: 500, position: "fixed", bottom: 0 }}>
        <Navigation />
      </Paper>
    </div>
  );
}

export default RootLayout;
