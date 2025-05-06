import { Outlet } from "react-router-dom";
import Navigation from "../components/navigation/Navigation";
import { useLocation } from "react-router-dom";

function RootLayout() {
  let location = useLocation();

  //*  Om användaren befinner sig på ticketssidan läggs en gradient till som kör över den standardiserade bakgrundsfärgen i page.
  return (
    <>
      <main className={`page flex flex--column ${location.pathname === "/tickets" && "page--gradient"}`}>{<Outlet />}</main>
      <Navigation />
    </>
  );
}

export default RootLayout;
