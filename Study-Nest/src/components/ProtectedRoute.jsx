import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, role }) {
  let loggedInUser = null;

  try {
    loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
  } catch (error) {
    localStorage.removeItem("loggedInUser");
  }

  if (!loggedInUser) {
    return <Navigate to="/login" replace />;
  }

  const userRole = loggedInUser.role?.toUpperCase();
  const requiredRole = role?.toUpperCase();

  if (userRole !== "ADMIN" && userRole !== "USER") {
    localStorage.removeItem("loggedInUser");
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && userRole !== requiredRole) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;
