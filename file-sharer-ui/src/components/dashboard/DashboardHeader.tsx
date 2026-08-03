import {
  Box,
  TextField,
  InputAdornment,
  IconButton,
  Avatar,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import ViewListIcon from "@mui/icons-material/ViewList";
import GridViewIcon from "@mui/icons-material/GridView";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";

import { useThemeStore } from "../../store/themeStore";

interface DashboardHeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const DashboardHeader = ({ searchQuery, setSearchQuery }: DashboardHeaderProps) => {
  const mode = useThemeStore((state) => state.mode);
  const toggleThemeStore = useThemeStore((state) => state.toggleTheme);

  const toggleTheme = () => {
    document.body.classList.add("theme-switching");

    toggleThemeStore();

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.body.classList.remove("theme-switching");
      });
    });
  };

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        bgcolor: "custom.header.bg",
        borderBottom: (theme) =>
          `1px solid ${theme.palette.custom.globalBorderColor}`,
        px: 3,
        py: 1,
        height: "60px",
        width: "100%",
        flexShrink: 0,
      }}
    >
      <TextField
        placeholder="Search files, folders..."
        variant="outlined"
        size="small"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        sx={{
          width: 400,
          bgcolor: "custom.header.searchBarBg",
          borderRadius: 2,
          border: (theme) =>
            `1px solid ${theme.palette.custom.header.searchBarBorder}`,
          "& .MuiOutlinedInput-root": {
            "& fieldset": { border: "none" },
            "& input": { color: "white", py: 1 },
          },
        }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon sx={{ color: "#94a3b8", fontSize: 20 }} />
            </InputAdornment>
          ),
        }}
        slotProps={{
          htmlInput: {
            sx: {
              "&::placeholder": {
                color: "custom.header.searchbarPlaceholder",
                opacity: 1,
                fontSize: 15,
              },
            },
          },
        }}
      />

      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <IconButton onClick={toggleTheme} sx={{ color: "#94a3b8" }}>
          {mode === "dark" ? (
            <Brightness7Icon fontSize="small" />
          ) : (
            <Brightness4Icon fontSize="small" />
          )}
        </IconButton>

        <Box
          sx={{
            bgcolor: "custom.header.fileDisplayOptionsBg",
            borderRadius: 2,
            display: "flex",
            p: 0.5,
          }}
        >
          <IconButton sx={{ color: "custom.header.listIconColor", p: 1 }}>
            <ViewListIcon fontSize="small" />
          </IconButton>
          <IconButton sx={{ color: "custom.header.gridIconColor", p: 1 }}>
            <GridViewIcon fontSize="small" />
          </IconButton>
        </Box>

        <IconButton sx={{ color: "#94a3b8" }}>
          <NotificationsNoneIcon fontSize="small" />
        </IconButton>

        <Avatar
          sx={{
            bgcolor: "#3b82f6",
            width: 32,
            height: 32,
            fontSize: "0.875rem",
          }}
        >
          JD
        </Avatar>
      </Box>
    </Box>
  );
};
