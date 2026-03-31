import { Navigate } from "react-router-dom";
import { useLibrary } from "../../context/LibraryContext";

export default function ProtectedRoute({ children, role }) {
  const { currentUser } = useLibrary();

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  if (role && currentUser.role !== role) {
    return <Navigate to={`/${currentUser.role}`} replace />;
  }

  return children;
}
