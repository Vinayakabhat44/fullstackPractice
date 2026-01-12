import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";

function UserDetailPage() {
  const { id } = useParams();
  const user = useSelector(state =>
    state.users.list.find(u => u.id === Number(id))
  );

  if (!user) return <p>Loading...</p>;

  return (
    <div>
      <h3>User Detail</h3>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
    </div>
  );
}

export default UserDetailPage;
