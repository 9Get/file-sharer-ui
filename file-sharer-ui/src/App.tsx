import { BrowserRouter, Routes, Route } from "react-router-dom";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { useMemo } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { useThemeStore } from "./store/themeStore";

declare module "@mui/material/styles" {
  interface Palette {
    custom: {
      blueBg: string;
      blueText: string;
      greenBg: string;
      greenText: string;
      uploadZoneBg: string;
      uploadZoneHoverBg: string;
      fileListHeadBg: string;
      headerBg: string;
      logoTextColor: string;
      fileListHeadTextColor: string;
    };
  }
  interface PaletteOptions {
    custom: {
      blueBg: string;
      blueText: string;
      greenBg: string;
      greenText: string;
      uploadZoneBg: string;
      uploadZoneHoverBg: string;
      filesListHeadBg: string;
      headerBg: string;
      logoTextColor: string;
      filesListHeadTextColor: string;
    };
  }
}

function App() {
  const mode = useThemeStore((state) => state.mode);

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          ...(mode === "light"
            ? {
                background: { default: "#f8fafc", paper: "#ffffff" },
                text: { primary: "#0f172a", secondary: "#64748b" },
              }
            : {
                background: { default: "#232C3B", paper: "#1e293b" },
                text: { primary: "#f8fafc", secondary: "#94a3b8" },
              }),
          custom: {
            blueBg: mode === "light" ? "#eff6ff" : "#1e3a8a",
            blueText: mode === "light" ? "#3b82f6" : "#60a5fa",
            greenBg: mode === "light" ? "#f0fdf4" : "#064e3b",
            greenText: mode === "light" ? "#22c55e" : "#4ade80",

            headerBg: mode === "light" ? "#dedede" : "#141A24",
            logoTextColor: mode === "light" ? "#64748b" : "#ffffff",

            uploadZoneBg: mode === "light" ? "#ffffff" : "#1e293b",
            uploadZoneHoverBg: mode === "light" ? "#f8fafc" : "#334155",

            filesListHeadBg: mode === "light" ? "#dedede" : "#1F2735",
            filesListHeadTextColor: mode === "light" ? "#64748b" : "#ffffff",
          },
        },
        components: {
          MuiCard: {
            styleOverrides: {
              root: {
                border: mode === "dark" ? "1px solid #334155" : "none",
              },
            },
          },
        },
      }),
    [mode],
  );

  const lightTheme = useMemo(
    () => createTheme({ palette: { mode: "light" } }),
    [],
  );

  return (
    <ThemeProvider theme={theme}>
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route
            path="/login"
            element={
              <ThemeProvider theme={lightTheme}>
                <Login />
              </ThemeProvider>
            }
          />
          <Route
            path="/register"
            element={
              <ThemeProvider theme={lightTheme}>
                <Register />
              </ThemeProvider>
            }
          />

          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />

          {/* Protected routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Dashboard />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
