import { Navigate } from "react-router-dom";
import { isLoggedIn, getRole } from "../auth/auth";

const ProtectedRoute = ({ children, allowedRole }) => {
  if (!isLoggedIn()) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRole && getRole() !== allowedRole) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
