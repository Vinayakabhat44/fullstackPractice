import { Button, Select, MenuItem } from "@mui/material";

function UsersToolbar({ view, setView }) {
  return (
    <div style={{ marginBottom: 10 }}>
      <Button>Create</Button>
      <Button>Delete</Button>

      <Select
        value={view}
        onChange={(e) => setView(e.target.value)}
        size="small"
      >
       <MenuItem value="tile">Tile</MenuItem>
       <MenuItem value="list">List</MenuItem>
      </Select>
    </div>
  );
}

export default UsersToolbar;
