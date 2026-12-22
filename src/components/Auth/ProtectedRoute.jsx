import { Navigate } from "react-router-dom";
import { useAuth } from "../../Hooks/useAuth";

export default function ProtectedRoute({ children, role }) {
  const { currentUser } = useAuth();

  if (!currentUser) {
    return <Navigate to="/login" />;
  }

  if (currentUser.role !== role) {
    return <Navigate to="/" />;
  }

  return children;
}