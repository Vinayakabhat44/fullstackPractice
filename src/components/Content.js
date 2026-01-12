import { Outlet } from "react-router-dom";
import { Box } from "@mui/material";

function Content() {
  return (
    <Box sx={{ padding: 2 }}>
      <Outlet />
    </Box>
  );
}

export default Content;
