import { Box, Button, Divider, Typography } from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import AppleIcon from "@mui/icons-material/Apple";
import GoogleIcon from "@mui/icons-material/Google";

export default function SocialAuth() {
  return (
    <>
      <Box sx={{ display: "flex", alignItems: "center", my: 2 }}>
        <Divider sx={{ flexGrow: 1, borderColor: "#f1f5f9" }} />
        <Typography
          variant="body2"
          sx={{ px: 3, color: "#94a3b8", fontSize: "0.85rem" }}
        >
          or continue with
        </Typography>
        <Divider sx={{ flexGrow: 1, borderColor: "#f1f5f9" }} />
      </Box>

      <Box sx={{ display: "flex", gap: 2 }}>
        {[
          { icon: <GoogleIcon sx={{ color: "#DB4437" }} />, name: "Google" },
          { icon: <GitHubIcon sx={{ color: "#1e293b" }} />, name: "GitHub" },
          { icon: <AppleIcon sx={{ color: "#0f172a" }} />, name: "Apple" },
        ].map((provider) => (
          <Button
            key={provider.name}
            variant="outlined"
            fullWidth
            sx={{
              py: 1.2,
              borderRadius: 3,
              borderColor: "#e2e8f0",
              bgcolor: "#ffffff",
              transition: "all 0.2s",
              "&:hover": {
                bgcolor: "#f8fafc",
                borderColor: "#cbd5e1",
                transform: "translateY(-1px)",
              },
            }}
          >
            {provider.icon}
          </Button>
        ))}
      </Box>
    </>
  );
}
