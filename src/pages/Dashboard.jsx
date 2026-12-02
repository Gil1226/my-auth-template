
import { useNavigate, Link } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import { logout } from "../services/authService";

function Dashboard() {
  const { user, profile } = useAuth();

  const navigate = useNavigate();

  async function handleLogout() {
    try {
      await logout();
      navigate("/login");
    } catch (error) {
      console.error(error.message);
    }
  }

  return (
    <div style={{ padding: "30px" }}>
      <h1>Dashboard</h1>

      <h2>Welcome, {profile?.full_name || user?.email}!</h2>

      <p>Email: {user?.email}</p>

      <p>User ID: {user?.id}</p>

      <p>
        Role: <strong>{profile?.role || "Loading..."}</strong>
      </p>

      {profile?.role === "admin" && (
        <div>
          <Link to="/admin">
            <button>Go to Admin Dashboard</button>
          </Link>
        </div>
      )}

      <br />

      <button onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}

export default Dashboard;
