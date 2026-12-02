
import { Navigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

function AdminRoute({ children }) {
  const {
    user,
    profile,
    loading,
    profileLoading,
  } = useAuth();

  if (loading || profileLoading) {
    return <h2>Checking permissions...</h2>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!profile) {
    return <h2>Unable to load user profile.</h2>;
  }

  if (profile.role !== "admin") {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

export default AdminRoute;
