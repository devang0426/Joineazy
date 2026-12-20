import { Navigate, Outlet } from "react-router";
import { useAuth } from "../context/AuthContext.jsx";

// Shows the nested pages only to users with the given role.
export default function ProtectedRoute({ role }) {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== role) return <Navigate to="/" replace />;
  return <Outlet />;
}
