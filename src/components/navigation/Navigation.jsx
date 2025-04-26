import { useNavigate } from "react-router-dom";
import "./Navigation.css";
import { useState } from "react";
import Box from "@mui/material/Box";
import BottomNavigation from "@mui/material/BottomNavigation";
import BottomNavigationAction from "@mui/material/BottomNavigationAction";
import { Home, Event, ShoppingBasket } from "@mui/icons-material";
import { red } from "@mui/material/colors";

function Navigation() {
  const [value, setValue] = useState(0);
  const navigate = useNavigate();
  return (
    <nav>
      <BottomNavigation
        showLabels
        value={value}
        // & och klassnamn: väljer ut css-klassen och kör över standardstylingen
        sx={{ "& .css-1kcvi62-MuiBottomNavigationAction-label": { fontFamily: "Sansita" } }}
        onChange={(event, newValue) => {
          setValue(newValue);
        }}
      >
        <BottomNavigationAction label="Home" icon={<Home />} onClick={() => navigate("/")} />

        <BottomNavigationAction label="Events" icon={<Event />} onClick={() => navigate("/events")} />

        <BottomNavigationAction label="Orders" icon={<ShoppingBasket />} onClick={() => navigate("/orders")} />
      </BottomNavigation>
    </nav>
  );
}

export default Navigation;
