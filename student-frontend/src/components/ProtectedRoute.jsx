import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
// This code is for ProtectedRoute
function ProtectedRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}

export default ProtectedRoute