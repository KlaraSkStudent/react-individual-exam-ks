import { useNavigate } from "react-router-dom";
import "./Navigation.css";
import { useState } from "react";
import BottomNavigation from "@mui/material/BottomNavigation";
import BottomNavigationAction from "@mui/material/BottomNavigationAction";
import { Home, Event, ShoppingBasket } from "@mui/icons-material";

function Navigation() {
  // * Håller koll på vilken ikon användaren befinner sig på.
  const [value, setValue] = useState(0);

  const navigate = useNavigate();

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <nav>
      <BottomNavigation
        showLabels
        value={value}
        // & och klassnamn som hittas via inspektorn i webbläsaren: väljer ut css-klassen och kör över standardstylingen
        sx={{
          "& .css-1kcvi62-MuiBottomNavigationAction-label": { fontFamily: "Sansita" },
        }}
        onChange={handleChange}
      >
        <BottomNavigationAction
          label="Home"
          icon={<Home />}
          onClick={() => navigate("/")}
          sx={{ "&.Mui-selected": { color: "#f56b9a" } }}
        />

        <BottomNavigationAction
          label="Events"
          icon={<Event />}
          onClick={() => navigate("/events")}
          sx={{ "&.Mui-selected": { color: "#f56b9a" } }}
        />

        <BottomNavigationAction
          label="Orders"
          icon={<ShoppingBasket />}
          onClick={() => navigate("/orders")}
          sx={{ "&.Mui-selected": { color: "#f56b9a" } }}
        />
      </BottomNavigation>
    </nav>
  );
}

export default Navigation;
