import { useLocation, useNavigate } from "react-router-dom";
import "./Navigation.css";
import { useEffect, useState } from "react";
import BottomNavigation from "@mui/material/BottomNavigation";
import BottomNavigationAction from "@mui/material/BottomNavigationAction";
import { Home, Event, ShoppingBasket, LocalActivity } from "@mui/icons-material";
import "./Navigation.css";
import { Badge, createTheme, ThemeProvider } from "@mui/material";
import useCartStore from "../../stores/useCartStore";
import useBookedTicketsStore from "../../stores/useBookedTicketsStore";

function Navigation() {
  // * Håller koll på vilken ikon användaren befinner sig på.
  const [value, setValue] = useState(0);

  const { count } = useCartStore();
  const { bookedTickets } = useBookedTicketsStore();
  const navigate = useNavigate();
  const location = useLocation();

  const theme = createTheme({
    palette: { primary: { main: "#f56b9a" }, secondary: { main: "#231f42" } },
  });

  // * När användaren klickar i navbaren byts det aktiva menyelementet mha handleChange och setValue. Value styr vilket av menyalternativen som ska få markeras som aktivt..
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  // * useEffect används för att lyssna efter förändringar i url:en. Det gör att andra typer av navigering än i menyn fångas upp. T ex om användaren klickar på en "Till varukorgen"-knapp. Beroende på vilken url användaren hamnar på uppdateras value och rätt menyalternativ markeras som aktivt.
  const mapUrlToValue = (currentLocation) => {
    currentLocation === "/" && setValue(0);
    currentLocation === "/events" && setValue(1);
    currentLocation === "/orders" && setValue(2);
    currentLocation === "/tickets" && setValue(3);
  };

  useEffect(() => {
    mapUrlToValue(location.pathname);
  }, [location]);

  return (
    <nav className="navigation">
      <ThemeProvider theme={theme}>
        <BottomNavigation
          showLabels
          value={value}
          // & och klassnamn som hittas via inspektorn i webbläsaren: väljer ut css-klassen och kör över standardstylingen
          sx={{
            "& .css-1kcvi62-MuiBottomNavigationAction-label": { fontFamily: "Fira Sans", fontWeight: 500 },
          }}
          onChange={handleChange}
        >
          <BottomNavigationAction label="Home" icon={<Home />} onClick={() => navigate("/")} />
          <BottomNavigationAction label="Events" icon={<Event />} onClick={() => navigate("/events")} />

          <BottomNavigationAction
            label="Orders"
            icon={
              <Badge badgeContent={count} color="primary">
                <ShoppingBasket />
              </Badge>
            }
            onClick={() => navigate("/orders")}
          />

          <BottomNavigationAction
            label="Tickets"
            icon={
              <Badge variant="dot" badgeContent={bookedTickets.length} color="secondary">
                <LocalActivity />
              </Badge>
            }
            onClick={() => navigate("/tickets")}
          />
        </BottomNavigation>
      </ThemeProvider>
    </nav>
  );
}

export default Navigation;
