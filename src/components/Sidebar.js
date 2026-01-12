import { useNavigate } from "react-router-dom";
import { Box, Button } from "@mui/material";

function Sidebar() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        width: 200,
        backgroundColor: "#f5f5f5",
        padding: 2,
        marginTop: "64px"
      }}
    >
      <Button
        fullWidth
        variant="contained"
        sx={{ mb: 1 }}
        onClick={() => navigate("/users")}
      >
        Users
      </Button>

      <Button
        fullWidth
        variant="contained"
        onClick={() => navigate("/products")}
      >
        Products
      </Button>
    </Box>
  );
}

export default Sidebar;
