import { Outlet } from "react-router-dom";
import Navigation from "../components/navigation/Navigation";
import { Paper } from "@mui/material";
import { useLocation } from "react-router-dom";

// * Paper blir som en yta som klistras längst ned med specifik styling, alltså fixed bottom 0
function RootLayout() {
  let location = useLocation();
  console.log(location.pathname);

  //*  Om användaren befinner sig på ticketssidan läggs en gradient till som kör över den standardiserade bakgrundsfärgen i page.
  return (
    <>
      <main className={`page flex flex--column ${location.pathname === "/tickets" && "page--gradient"}`}>{<Outlet />}</main>
      <Paper className="app" sx={{ position: "fixed", bottom: 0 }}>
        <Navigation />
      </Paper>
    </>
  );
}

export default RootLayout;
