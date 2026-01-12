import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers } from "./usersSlice";
import UsersToolbar from "../../components/Toolbar";
import { useNavigate } from "react-router-dom";
import { Card, CircularProgress, Box } from "@mui/material";

function UsersPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { list: users, status } = useSelector(
    (state) => state.users
  );

  const [view, setView] = useState("tile");

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  // 🔴 IMPORTANT: handle loading
  if (status === "loading") {
    return <CircularProgress />;
  }

  return (
    <div>
      <h2>Users</h2>

      <UsersToolbar view={view} setView={setView} />

      {users.length === 0 && <p>No users found</p>}

      {view === "tile" && (
        <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
          {users.map((user) => (
            <Card
              key={user.id}
              sx={{ p: 2, width: 200, cursor: "pointer" }}
              onClick={() => navigate(`/users/${user.id}`)}
            >
              <strong>{user.name}</strong>
              <p>{user.email}</p>
            </Card>
          ))}
        </Box>
      )}

      {view === "list" && (
        <ul>
          {users.map((user) => (
            <li
              key={user.id}
              style={{ cursor: "pointer" }}
              onClick={() => navigate(`/users/${user.id}`)}
            >
              {user.name} - {user.email}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default UsersPage;
