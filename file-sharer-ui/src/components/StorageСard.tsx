import { Box, Typography, Button, Stack, useTheme } from "@mui/material";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

const data = [
  { label: "Documents", value: 12.4, color: "#3b82f6" },
  { label: "Media", value: 28.1, color: "#a78bfa" },
  { label: "Archives", value: 8.7, color: "#f59e0b" },
  { label: "Other", value: 3.2, color: "#64748b" },
];

export const StorageCard = () => {
  const theme = useTheme();
  const percentage = 52; // Здесь будет динамическое значение

  return (
    <Box
      sx={{
        bgcolor: "custom.mainDrive.infoCardBg",
        borderRadius: 4,
        p: 3,
        border: (theme) =>
          `1px solid ${theme.palette.custom.mainDrive.infoCardBorder}`,
        color: "white",
      }}
    >
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
        <Typography fontWeight="bold" sx={{ color: "text.primary" }}>
          Storage
        </Typography>
        <Typography
          variant="body2"
          sx={{ color: "#3b82f6", cursor: "pointer" }}
        >
          Upgrade
        </Typography>
      </Box>

      {/* Круговой прогресс */}
      <Box sx={{ width: 120, height: 120, mx: "auto", mb: 2 }}>
        <CircularProgressbar
          value={percentage}
          text={`${percentage}`}
          styles={buildStyles({
            textColor: theme.palette.text.primary,
            pathColor: "#3b82f6",
            trailColor: "#1e293b",
            textSize: "24px",
          })}
        />
        <Typography
          variant="caption"
          sx={{
            display: "block",
            textAlign: "center",
            mt: -6,
            color: "#94a3b8",
          }}
        >
          of 100 GB
        </Typography>
      </Box>

      {/* Полоска (Multi-segment progress) */}
      <Stack
        direction="row"
        sx={{ height: 8, borderRadius: 4, overflow: "hidden", mb: 3 }}
      >
        {data.map((item) => (
          <Box
            key={item.label}
            sx={{ width: `${(item.value / 100) * 100}%`, bgcolor: item.color }}
          />
        ))}
      </Stack>

      {/* Список типов файлов */}
      <Stack spacing={1.5}>
        {data.map((item) => (
          <Box
            key={item.label}
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  bgcolor: item.color,
                }}
              />
              <Typography variant="body2" sx={{ color: "#94a3b8" }}>
                {item.label}
              </Typography>
            </Box>
            <Typography
              variant="body2"
              sx={{ color: "text.primary", fontWeight: 600 }}
            >
              {item.value} GB
            </Typography>
          </Box>
        ))}
      </Stack>

      <Button
        variant="contained"
        fullWidth
        sx={{
          mt: 3,
          borderRadius: 3,
          py: 1.5,
          color: "text.primary",
          bgcolor: "custom.mainDrive.upgradeButtonBg",

          transition:
            "background-color .2s ease-in-out, transform .2s ease-in-out, box-shadow .2s ease-in-out",

          "&:hover": {
            bgcolor: "custom.mainDrive.upgradeButtonHoverBg",
            transform: "translateY(-1px)",
            boxShadow: 3,
          },
        }}
      >
        Get 1 TB for $9.99/mo
      </Button>
    </Box>
  );
};
