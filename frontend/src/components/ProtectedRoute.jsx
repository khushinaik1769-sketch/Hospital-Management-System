
import { Navigate, useLocation } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import Loader from "./Loader";

const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { user, isAuthenticated, loading } = useAuth();
  const location = useLocation();

  // Wait for authentication verification
  if (loading) {
    return <Loader />;
  }

  // Redirect if user is not logged in
  if (!isAuthenticated || !user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  // Normalize role
  const userRole = String(user.role || "").trim().toLowerCase();

  // Check user role permission
  if (
    allowedRoles.length > 0 &&
    !allowedRoles.map((role) => role.toLowerCase()).includes(userRole)
  ) {
    switch (userRole) {
      case "admin":
        return <Navigate to="/admin-dashboard" replace />;

      case "doctor":
        return <Navigate to="/doctor-dashboard" replace />;

      case "patient":
        return <Navigate to="/patient-dashboard" replace />;

      case "receptionist":
        return <Navigate to="/receptionist-dashboard" replace />;

      default:
        return <Navigate to="/login" replace />;
    }
  }

  return children;
};

export default ProtectedRoute;
