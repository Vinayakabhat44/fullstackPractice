import Sidebar from "./components/Sidebar";
import { Outlet } from "react-router-dom";
import { Box, AppBar, Toolbar, Typography } from "@mui/material";

function Dashboard() {
  return (
    <Box sx={{ display: "flex", height: "100vh" }}>
      
      {/* Top App Bar */}
      <AppBar position="fixed">
        <Toolbar>
          <Typography variant="h6">
            MyApp Dashboard
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Sidebar */}
      <Sidebar />

      {/* Content Area */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          marginTop: "64px" // height of AppBar
        }}
      >
        {/* Routed pages appear here */}
        <Outlet />
      </Box>

    </Box>
  );
}

export default Dashboard;
