import {
  Box,
  Typography,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Button,
  CircularProgress,
} from "@mui/material";
import CloudIcon from "@mui/icons-material/Cloud";
import FolderIcon from "@mui/icons-material/Folder";
import PeopleIcon from "@mui/icons-material/People";
import StarIcon from "@mui/icons-material/Star";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import { NavLink } from "react-router-dom";

const menuItems = [
  { text: "My Drive", icon: <FolderIcon />, path: "/" },
  { text: "Shared with me", icon: <PeopleIcon />, path: "/shared" },
  { text: "Starred", icon: <StarIcon />, path: "/starred" },
  { text: "Recent", icon: <AccessTimeIcon />, path: "/recent" },
  { text: "Trash", icon: <DeleteIcon />, path: "/trash" },
];

interface SidebarProps {
  onUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  uploading: boolean;
}

export const Sidebar = ({ onUpload, uploading }: SidebarProps) => {
  return (
    <Box
      sx={{
        width: {
          xl: 280,
          lg: 240,
          md: 110,
        },
        bgcolor: "custom.sidebar.bg",
        p: 2,
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        borderRight: (theme) =>
          `1px solid ${theme.palette.custom.globalBorderColor}`,
      }}
    >
      <Box
        sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2, px: 1 }}
      >
        <CloudIcon sx={{ color: "#3b82f6", fontSize: 32 }} />
        <Typography variant="h6" fontWeight="700" color="text.primary">
          CloudVault
        </Typography>
      </Box>

      <Button
        variant="contained"
        component="label"
        disabled={uploading}
        startIcon={
          uploading ? (
            <CircularProgress size={20} color="inherit" />
          ) : (
            <AddIcon />
          )
        }
        sx={{
          bgcolor: "#3b82f6",
          borderRadius: 3,
          py: 1.5,
          mb: 4,
          textTransform: "none",
          fontWeight: 700,
          fontSize: 16,
          color: "white",
          "&:hover": { bgcolor: "#2563eb" },
        }}
      >
        {uploading ? "Uploading..." : "New upload"}
        <input type="file" hidden onChange={onUpload} />
      </Button>

      <List>
        {menuItems.map((item) => (
          <ListItemButton
            key={item.text}
            component={NavLink}
            to={item.path}
            sx={{
              borderRadius: 3,
              color: "custom.sidebar.menuItemColor",
              transition: (theme) =>
                theme.transitions.create(["transform", "box-shadow"], {
                  duration: theme.transitions.duration.shorter,
                }),

              "&:hover": {
                bgcolor: "custom.sidebar.menuItemHoveredBg",
                color: "#fff",
                transform: "translateX(4px)",
              },

              "&.active": {
                bgcolor: "custom.sidebar.menuItemActiveBg",
                color: "custom.sidebar.menuItemActiveColor",
              },
            }}
          >
            <ListItemIcon
              sx={{
                color: "inherit",
                minWidth: 40,
                transition: "color .2s ease-in-out",
              }}
            >
              {item.icon}
            </ListItemIcon>
            <ListItemText primary={item.text} />
          </ListItemButton>
        ))}
      </List>
    </Box>
  );
};
