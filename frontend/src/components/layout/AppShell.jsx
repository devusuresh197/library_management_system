import {
  Alert,
  AppBar,
  Avatar,
  Box,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Snackbar,
  Toolbar,
  Typography
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { useMemo, useState } from "react";
import { useLibrary } from "../../context/LibraryContext";

const drawerWidth = 260;

export default function AppShell() {
  const { currentUser, logout, toast, setToast } = useLibrary();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const links = useMemo(() => {
    if (currentUser?.role === "admin") {
      return [
        { label: "Dashboard", path: "/admin" },
        { label: "Manage Books", path: "/admin/books" },
        { label: "Manage Requests", path: "/admin/requests" },
        { label: "Fine Management", path: "/admin/fines" },
        { label: "Profile", path: "/admin/profile" }
      ];
    }

    return [
      { label: "Dashboard", path: "/student" },
      { label: "Book Catalog", path: "/student/catalog" },
      { label: "My Activity", path: "/student/activity" },
      { label: "Reservations", path: "/student/reservations" },
      { label: "Profile", path: "/student/profile" }
    ];
  }, [currentUser?.role]);

  const drawer = (
    <Box className="sidebar-shell">
      <Typography variant="h6" sx={{ mb: 0.5 }}>
        Library Hub
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        {currentUser?.role === "admin" ? "Admin Control" : "Student Portal"}
      </Typography>
      <List sx={{ p: 0 }}>
        {links.map((link) => (
          <ListItemButton
            key={link.path}
            selected={location.pathname === link.path}
            onClick={() => {
              navigate(link.path);
              setOpen(false);
            }}
            sx={{ borderRadius: 3, mb: 1 }}
          >
            <ListItemText primary={link.label} />
          </ListItemButton>
        ))}
      </List>
      <Divider sx={{ my: 2 }} />
      <ListItemButton onClick={logout} sx={{ borderRadius: 3 }}>
        <ListItemText primary="Logout" />
      </ListItemButton>
    </Box>
  );

  return (
    <Box sx={{ display: "flex" }}>
      <AppBar
        position="fixed"
        color="inherit"
        elevation={0}
        sx={{ width: { md: `calc(100% - ${drawerWidth}px)` }, ml: { md: `${drawerWidth}px` } }}
      >
        <Toolbar sx={{ justifyContent: "space-between" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <IconButton sx={{ display: { md: "none" } }} onClick={() => setOpen(true)}>
              <MenuIcon />
            </IconButton>
            <Typography variant="h6">Library Management System</Typography>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <Avatar sx={{ bgcolor: "secondary.main" }}>{currentUser?.name?.[0]}</Avatar>
            <Box>
              <Typography variant="body2" fontWeight={700}>
                {currentUser?.name}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {currentUser?.role}
              </Typography>
            </Box>
          </Box>
        </Toolbar>
      </AppBar>

      <Box component="nav" sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}>
        <Drawer
          variant="temporary"
          open={open}
          onClose={() => setOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{ display: { xs: "block", md: "none" }, "& .MuiDrawer-paper": { width: drawerWidth } }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          open
          sx={{
            display: { xs: "none", md: "block" },
            "& .MuiDrawer-paper": { width: drawerWidth, boxSizing: "border-box", border: "none" }
          }}
        >
          {drawer}
        </Drawer>
      </Box>

      <Box component="main" className="page-shell">
        <Toolbar />
        <Outlet />
      </Box>

      <Snackbar
        open={toast.open}
        autoHideDuration={3000}
        onClose={() => setToast((prev) => ({ ...prev, open: false }))}
      >
        <Alert severity={toast.severity} variant="filled">
          {toast.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
