import { BrowserRouter, Routes, Route } from "react-router-dom";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { useMemo } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import { ProtectedRoute } from "./components/common/ProtectedRoute";
import { useThemeStore } from "./store/themeStore";
import { DashboardNew } from "./pages/DashboardNew";
import { CssBaseline } from "@mui/material";
import { Trash } from "./pages/Trash";

declare module "@mui/material/styles" {
  interface Palette {
    custom: {
      header: {
        bg: string;
        searchbarPlaceholder: string;
        searchBarBg: string;
        searchBarBorder: string;
        fileDisplayOptionsBg: string;
        listIconColor: string;
        gridIconColor: string;
      };
      sidebar: {
        bg: string;
        menuItemColor: string;
        menuItemActiveBg: string;
        menuItemActiveColor: string;
        menuItemHoveredBg: string;
        menuItemHoveredColor: string;
      };
      mainDrive: {
        bg: string;
        infoCardBg: string;
        infoCardBorder: string;
        uploadZoneBg: string;
        uploadZoneHoverBg: string;
        uploadZoneBorder: string;
        uploadIconBg: string;
        filesListHeadBg: string;
        fileListHeadTextColor: string;
        upgradeButtonBg: string;
        upgradeButtonHoverBg: string;
      };
      trashPage: {
        bg: string;
        trashEmptyBg: string;
        trashEmptyBorder: string;
        iconBg: string;
        itemBg: string;
        itemBorder: string;
      };
      globalBorderColor: string;
      blueBg: string;
      blueText: string;
      greenBg: string;
      greenText: string;
    };
  }

  interface PaletteOptions {
    custom?: {
      header?: {
        bg?: string;
        searchbarPlaceholder?: string;
        searchBarBg?: string;
        searchBarBorder?: string;
        fileDisplayOptionsBg?: string;
        listIconColor?: string;
        gridIconColor?: string;
      };
      sidebar?: {
        bg?: string;
        menuItemColor?: string;
        menuItemActiveBg?: string;
        menuItemActiveColor?: string;
        menuItemHoveredBg?: string;
        menuItemHoveredColor?: string;
      };
      mainDrive: {
        bg?: string;
        infoCardBg?: string;
        infoCardBorder?: string;
        uploadZoneBg?: string;
        uploadZoneHoverBg?: string;
        uploadZoneBorder?: string;
        uploadIconBg?: string;
        filesListHeadBg?: string;
        filesListHeadTextColor?: string;
        upgradeButtonBg?: string;
        upgradeButtonHoverBg?: string;
      };
      trashPage: {
        bg?: string;
        trashEmptyBg?: string;
        trashEmptyBorder?: string;
        iconBg?: string;
        itemBg?: string;
        itemBorder?: string;
      };
      globalBorderColor: string;
      blueBg: string;
      blueText: string;
      greenBg: string;
      greenText: string;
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
                text: { primary: "#0f172a", secondary: "#6D768B" },
              }
            : {
                background: { default: "#161B22", paper: "#161B22" },
                text: { primary: "#ffffff", secondary: "#737D89" },
              }),
          custom: {
            header: {
              bg: mode === "light" ? "#ffffff" : "#161B22",
              searchbarPlaceholder: mode === "light" ? "#A1A6B8" : "#424953",
              searchBarBg: mode === "light" ? "#F5F7FA" : "#1C2333",
              searchBarBorder: mode === "light" ? "#E4E6E8" : "#2C3341",

              fileDisplayOptionsBg: mode === "light" ? "#F5F7FA" : "#1e293b",
              listIconColor: mode === "light" ? "#B8C3D1" : "#94a3b8",
              gridIconColor: mode === "light" ? "#B8C3D1" : "#94a3b8",
            },

            sidebar: {
              bg: mode === "light" ? "#ffffff" : "#161B22",
              menuItemColor: mode === "light" ? "#647492" : "#94a3b8",
              menuItemActiveBg: mode === "light" ? "#EEF3FD" : "#192640",
              menuItemActiveColor: mode === "light" ? "#1D88E9" : "#57A5FA",
              menuItemHoveredBg: mode === "light" ? "#EEF3FD" : "#1e293b",
              menuItemHoveredColor: mode === "light" ? "#1D88E9" : "#57A5FA",
            },

            mainDrive: {
              bg: mode === "light" ? "#F0F4F9" : "#0D1117",
              infoCardBg: mode === "light" ? "#FFFFFF" : "#161B22",
              infoCardBorder: mode === "light" ? "#EDEDED" : "#1E293B",

              uploadZoneBg: mode === "light" ? "#EDF1F6" : "#12161C",
              uploadZoneHoverBg: mode === "light" ? "#f8fafc" : "#161b22",
              uploadZoneBorder: mode === "light" ? "#CED2D6" : "#2E3237",
              uploadIconBg: mode === "light" ? "#DDE6F5" : "#15223B",

              filesListHeadBg: mode === "light" ? "#F5F7FA" : "#1B1F26",
              filesListHeadTextColor: mode === "light" ? "#64748b" : "#484F50",

              upgradeButtonBg: mode === "light" ? "#EEF3FD" : "#1E293B",
              upgradeButtonHoverBg: mode === "light" ? "#D5DFF1" : "#263244",
            },
            trashPage: {
              bg: mode === "light" ? "#F0F4F9" : "#0D1117",
              trashEmptyBg: mode === "light" ? "#EDF1F6" : "#12161C",
              trashEmptyBorder: mode === "light" ? "#CED2D6" : "#12161C",
              iconBg: mode === "light" ? "#DDE6F5" : "#12161C",

              itemBg: mode === "light" ? "#FFFFFF" : "#161B22",
              itemBorder: mode === "light" ? "#EDEDED" : "#1E293B",
            },
            globalBorderColor: mode === "light" ? "#EDEDED" : "#262B32",

            blueBg: mode === "light" ? "#eff6ff" : "#1e3a8a",
            blueText: mode === "light" ? "#3b82f6" : "#60a5fa",
            greenBg: mode === "light" ? "#f0fdf4" : "#064e3b",
            greenText: mode === "light" ? "#22c55e" : "#4ade80",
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
      <CssBaseline />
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
            <Route path="/" element={<DashboardNew />} />
            <Route path="/trash" element={<Trash />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
