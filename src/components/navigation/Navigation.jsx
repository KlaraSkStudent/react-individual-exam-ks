import { useLocation, useNavigate } from "react-router-dom";
import "./Navigation.css";
import { useEffect, useState } from "react";
import BottomNavigation from "@mui/material/BottomNavigation";
import BottomNavigationAction from "@mui/material/BottomNavigationAction";
import { Home, Event, ShoppingBasket } from "@mui/icons-material";

function Navigation() {
  // * Håller koll på vilken ikon användaren befinner sig på.
  const [value, setValue] = useState(0);

  const navigate = useNavigate();
  const location = useLocation();

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  useEffect(() => {
    console.log(`Nuvarande location: ${location.pathname}`);
  }, [location]);

  return (
    <nav>
      <BottomNavigation
        showLabels
        value={value}
        // & och klassnamn som hittas via inspektorn i webbläsaren: väljer ut css-klassen och kör över standardstylingen
        sx={{
          "& .css-1kcvi62-MuiBottomNavigationAction-label": { fontFamily: "Fira Sans", fontWeight: 500 },
        }}
        onChange={handleChange}
      >
        <BottomNavigationAction
          label="Home"
          icon={<Home />}
          onClick={() => navigate("/")}
          sx={{ "&.Mui-selected": { color: "var(--pink)" } }}
        />

        <BottomNavigationAction
          label="Events"
          icon={<Event />}
          onClick={() => navigate("/events")}
          sx={{ "&.Mui-selected": { color: "var(--pink)" } }}
        />

        <BottomNavigationAction
          label="Orders"
          icon={<ShoppingBasket />}
          onClick={() => navigate("/orders")}
          sx={{ "&.Mui-selected": { color: "var(--pink)" } }}
        />
      </BottomNavigation>
    </nav>
  );
}

export default Navigation;
