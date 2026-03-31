import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { apiRequest, authStorage } from "../api/client";

const LibraryContext = createContext(null);

const normalizeBook = (book) => ({
  ...book,
  id: book._id || book.id
});

const normalizeUser = (user) =>
  user
    ? {
        ...user,
        id: user._id || user.id
      }
    : null;

const normalizeRequest = (request) => ({
  ...request,
  id: request.id || request._id,
  userId: typeof request.userId === "string" ? request.userId : request.userId?.$oid || request.userId,
  bookId: typeof request.bookId === "string" ? request.bookId : request.bookId?.$oid || request.bookId,
  book: normalizeBook(request.book),
  user: normalizeUser(request.user)
});

export function LibraryProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(authStorage.getUser());
  const [books, setBooks] = useState([]);
  const [requests, setRequests] = useState([]);
  const [settings, setSettings] = useState({ finePerDay: 15 });
  const [adminStats, setAdminStats] = useState({
    totalBooks: 0,
    issued: 0,
    pending: 0,
    overdue: 0,
    totalStudents: 0,
    totalFines: 0
  });
  const [studentStats, setStudentStats] = useState({ borrowed: 0, requests: 0, fines: 0 });
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ open: false, message: "", severity: "success" });

  const notify = (message, severity = "success") => setToast({ open: true, message, severity });

  const fetchBooks = async () => {
    const data = await apiRequest("/books");
    setBooks((data.books || []).map(normalizeBook));
  };

  const fetchRequests = async () => {
    const data = await apiRequest("/requests");
    setRequests((data.requests || []).map(normalizeRequest));
  };

  const fetchSettings = async () => {
    const data = await apiRequest("/settings");
    setSettings(data.settings || { finePerDay: 15 });
  };

  const fetchStats = async (role = currentUser?.role) => {
    if (!role) return;
    const data = await apiRequest(`/dashboard/${role}`);
    if (role === "admin") {
      setAdminStats(data.stats);
    } else {
      setStudentStats(data.stats);
    }
  };

  const hydrateApp = async (role = currentUser?.role) => {
    if (!role) return;
    setLoading(true);
    try {
      await Promise.all([fetchBooks(), fetchRequests(), fetchSettings(), fetchStats(role)]);
    } catch (error) {
      notify(error.message, "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (currentUser && authStorage.getToken()) {
      hydrateApp(currentUser.role);
    }
  }, [currentUser]);

  const login = async (email, password, role) => {
    try {
      const data = await apiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password, role })
      });
      authStorage.setToken(data.token);
      authStorage.setUser(data.user);
      setCurrentUser(data.user);
      notify(`Welcome back, ${data.user.name}.`);
      return { ok: true, role: data.user.role };
    } catch (error) {
      notify(error.message, "error");
      return { ok: false };
    }
  };

  const register = async (payload) => {
    try {
      const data = await apiRequest("/auth/register", {
        method: "POST",
        body: JSON.stringify(payload)
      });
      authStorage.setToken(data.token);
      authStorage.setUser(data.user);
      setCurrentUser(data.user);
      notify("Student account created successfully.");
      return { ok: true, role: data.user.role };
    } catch (error) {
      notify(error.message, "error");
      return { ok: false };
    }
  };

  const logout = () => {
    authStorage.clearToken();
    authStorage.clearUser();
    setCurrentUser(null);
    setBooks([]);
    setRequests([]);
    notify("Logged out.");
  };

  const addBook = async (payload) => {
    try {
      await apiRequest("/books", {
        method: "POST",
        body: JSON.stringify(payload)
      });
      await hydrateApp("admin");
      notify("Book added.");
    } catch (error) {
      notify(error.message, "error");
    }
  };

  const updateBook = async (id, payload) => {
    try {
      await apiRequest(`/books/${id}`, {
        method: "PUT",
        body: JSON.stringify(payload)
      });
      await hydrateApp("admin");
      notify("Book updated.");
    } catch (error) {
      notify(error.message, "error");
    }
  };

  const deleteBook = async (id) => {
    try {
      await apiRequest(`/books/${id}`, { method: "DELETE" });
      await hydrateApp("admin");
      notify("Book deleted.");
    } catch (error) {
      notify(error.message, "error");
    }
  };

  const createRequest = async (bookId, type) => {
    try {
      await apiRequest("/requests", {
        method: "POST",
        body: JSON.stringify({ bookId, type })
      });
      await hydrateApp(currentUser.role);
      notify(type === "borrow" ? "Borrow request submitted." : "Reservation submitted.");
    } catch (error) {
      notify(error.message, "error");
    }
  };

  const updateRequestStatus = async (requestId, status, extra = {}) => {
    try {
      await apiRequest(`/requests/${requestId}`, {
        method: "PATCH",
        body: JSON.stringify({ status, ...extra })
      });
      await hydrateApp("admin");
      notify(`Request marked as ${status}.`);
    } catch (error) {
      notify(error.message, "error");
    }
  };

  const issueRequest = async (requestId, pickupDate) => {
    await updateRequestStatus(requestId, "issued", { pickupDate });
  };

  const markFinePaid = async (requestId, finePaid) => {
    try {
      await apiRequest(`/requests/${requestId}`, {
        method: "PATCH",
        body: JSON.stringify({ finePaid })
      });
      await hydrateApp("admin");
      notify(finePaid ? "Fine marked as paid." : "Fine marked as unpaid.");
    } catch (error) {
      notify(error.message, "error");
    }
  };

  const setFinePerDay = async (finePerDay) => {
    try {
      const data = await apiRequest("/settings", {
        method: "PATCH",
        body: JSON.stringify({ finePerDay: Number(finePerDay) || 0 })
      });
      setSettings(data.settings);
      await hydrateApp(currentUser.role);
      notify("Fine rate updated.");
    } catch (error) {
      notify(error.message, "error");
    }
  };

  const students = useMemo(
    () => Array.from(new Map(requests.filter((item) => item.user).map((item) => [item.user.id, item.user])).values()),
    [requests]
  );

  return (
    <LibraryContext.Provider
      value={{
        currentUser,
        books,
        requests,
        settings,
        students,
        adminStats,
        studentStats,
        loading,
        toast,
        setToast,
        login,
        register,
        logout,
        addBook,
        updateBook,
        deleteBook,
        createRequest,
        updateRequestStatus,
        issueRequest,
        markFinePaid,
        setFinePerDay,
        hydrateApp
      }}
    >
      {children}
    </LibraryContext.Provider>
  );
}

export function useLibrary() {
  return useContext(LibraryContext);
}
