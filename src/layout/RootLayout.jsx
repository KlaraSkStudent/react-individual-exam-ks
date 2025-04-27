import { Outlet } from "react-router-dom";
import Navigation from "../components/navigation/Navigation";
import { Paper } from "@mui/material";

// * Paper blir som en yta som klistras längst ned med specifik styling, alltså fixed bottom 0
function RootLayout() {
  return (
    <div className="page">
      <main>
        <Outlet />
      </main>

      <Paper sx={{ width: 500, position: "fixed", bottom: 0 }}>
        <Navigation />
      </Paper>
    </div>
  );
}

export default RootLayout;
