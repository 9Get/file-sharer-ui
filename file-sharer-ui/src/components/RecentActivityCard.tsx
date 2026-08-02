import {
  Box,
  Typography,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
} from "@mui/material";

interface ActivityItem {
  id: string;
  user: string;
  action: string;
  fileName: string;
  time: string;
  color: string;
}

const activities: ActivityItem[] = [
  {
    id: "1",
    user: "Sarah Chen",
    action: "shared",
    fileName: "Product Redesign v3.fig",
    time: "2h ago",
    color: "#a78bfa",
  },
  {
    id: "2",
    user: "You",
    action: "uploaded",
    fileName: "Q4 2025 Report.pdf",
    time: "3h ago",
    color: "#3b82f6",
  },
  {
    id: "3",
    user: "Marcus Lin",
    action: "edited",
    fileName: "Revenue Forecast.xlsx",
    time: "5h ago",
    color: "#22c55e",
  },
];

export const RecentActivity = () => {
  return (
    <Box
      sx={{
        bgcolor: "custom.mainDrive.infoCardBg",
        borderRadius: 4,
        p: 3,
        mt: 1,
        border: (theme) =>
          `1px solid ${theme.palette.custom.mainDrive.infoCardBorder}`,
        color: "white",
      }}
    >
      <Typography
        variant="h6"
        fontWeight="bold"
        sx={{ mb: 2, color: "text.primary" }}
      >
        Recent Activity
      </Typography>

      <List disablePadding>
        {activities.map((item) => (
          <ListItem key={item.id} sx={{ px: 0, alignItems: "flex-start" }}>
            <ListItemAvatar sx={{ minWidth: 24, mt: 0.5 }}>
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  bgcolor: item.color,
                }}
              />
            </ListItemAvatar>
            <ListItemText
              primary={
                <Typography variant="body2" sx={{ color: "text.primary" }}>
                  <Box component="span" fontWeight="600">
                    {item.user}
                  </Box>{" "}
                  {item.action}
                </Typography>
              }
              secondary={
                <>
                  <Typography
                    variant="body2"
                    sx={{ color: "#3b82f6", fontWeight: 500 }}
                  >
                    {item.fileName}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{ color: "#64748b", display: "block" }}
                  >
                    {item.time}
                  </Typography>
                </>
              }
            />
          </ListItem>
        ))}
      </List>
    </Box>
  );
};
