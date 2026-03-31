import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import App from "./App";
import { LibraryProvider } from "./context/LibraryContext";
import "./styles/app.css";

const theme = createTheme({
  palette: {
    primary: { main: "#16324f" },
    secondary: { main: "#be8a3d" },
    background: { default: "#f5f1e8" }
  },
  typography: {
    fontFamily: '"Segoe UI", sans-serif',
    h4: { fontWeight: 700 },
    h5: { fontWeight: 700 }
  },
  shape: { borderRadius: 16 }
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <LibraryProvider>
          <App />
        </LibraryProvider>
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>
);
