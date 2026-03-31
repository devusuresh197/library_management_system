import { Navigate, Route, Routes } from "react-router-dom";
import AppShell from "./components/layout/AppShell";
import ProtectedRoute from "./components/layout/ProtectedRoute";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ProfilePage from "./pages/ProfilePage";
import StudentDashboard from "./pages/student/StudentDashboard";
import CatalogPage from "./pages/student/CatalogPage";
import ActivityPage from "./pages/student/ActivityPage";
import ReservationsPage from "./pages/student/ReservationsPage";
import AdminDashboard from "./pages/admin/AdminDashboard";
import BookManagementPage from "./pages/admin/BookManagementPage";
import RequestManagementPage from "./pages/admin/RequestManagementPage";
import FineManagementPage from "./pages/admin/FineManagementPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route
        path="/student"
        element={
          <ProtectedRoute role="student">
            <AppShell />
          </ProtectedRoute>
        }
      >
        <Route index element={<StudentDashboard />} />
        <Route path="catalog" element={<CatalogPage />} />
        <Route path="activity" element={<ActivityPage />} />
        <Route path="reservations" element={<ReservationsPage />} />
        <Route path="profile" element={<ProfilePage />} />
      </Route>

      <Route
        path="/admin"
        element={
          <ProtectedRoute role="admin">
            <AppShell />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="books" element={<BookManagementPage />} />
        <Route path="requests" element={<RequestManagementPage />} />
        <Route path="fines" element={<FineManagementPage />} />
        <Route path="profile" element={<ProfilePage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
