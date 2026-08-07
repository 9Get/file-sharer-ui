import {
  Box,
  TextField,
  InputAdornment,
  IconButton,
  Avatar,
  MenuItem,
  ListItemIcon,
  Typography,
  Menu,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import ViewListIcon from "@mui/icons-material/ViewList";
import GridViewIcon from "@mui/icons-material/GridView";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";
import LogoutIcon from '@mui/icons-material/Logout';
import SettingsIcon from '@mui/icons-material/Settings';

import { useThemeStore } from "../../store/themeStore";
import { useAuthStore } from "../../store/authStore";
import { useState } from "react";
import { getInitials } from "../../utils/getInitials";

interface DashboardHeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  username?: string;
}

export const DashboardHeader = ({
  searchQuery,
  setSearchQuery,
  username = "User name",
}: DashboardHeaderProps) => {
  const mode = useThemeStore((state) => state.mode);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);
  const logout = useAuthStore((state) => state.logout);

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleAvatarClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    handleMenuClose();
    logout();
    window.location.href = "/login";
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

        <IconButton onClick={handleAvatarClick} sx={{ p: 0, ml: 1 }}>
          <Avatar sx={{ bgcolor: '#3b82f6', width: 32, height: 32, fontSize: '0.875rem', fontWeight: 'bold' }}>
            {getInitials(username)}
          </Avatar>
        </IconButton>

        <Menu
          anchorEl={anchorEl}
          open={open}
          onClose={handleMenuClose}
          onClick={handleMenuClose}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          PaperProps={{
            sx: {
              bgcolor: '#0f172a',
              color: 'white',
              border: '1px solid #1e293b',
              borderRadius: 2,
              minWidth: 160,
              mt: 1.5,
              '& .MuiMenuItem-root': {
                '&:hover': {
                  bgcolor: '#1e293b',
                },
              },
            },
          }}
        >
          <MenuItem onClick={handleMenuClose}>
            <ListItemIcon><SettingsIcon fontSize="small" sx={{ color: '#94a3b8' }} /></ListItemIcon>
            <Typography variant="body2">Settings</Typography>
          </MenuItem>
          
          <MenuItem onClick={handleLogout}>
            <ListItemIcon><LogoutIcon fontSize="small" sx={{ color: '#ef4444' }} /></ListItemIcon>
            <Typography variant="body2" sx={{ color: '#ef4444' }}>Log out</Typography>
          </MenuItem>
        </Menu>
      </Box>
    </Box>
  );
};
