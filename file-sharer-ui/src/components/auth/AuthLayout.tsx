import { Box, Typography } from "@mui/material";
import LayersIcon from "@mui/icons-material/Layers";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
  title: string;
  subtitle: string;
}

export default function AuthLayout({
  children,
  title,
  subtitle,
}: AuthLayoutProps) {
  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        fontFamily: '"Inter", "Outfit", "Roboto", sans-serif',
        bgcolor: "#f8fafc",
      }}
    >
      {/* Left Panel */}
      <Box
        sx={{
          flex: 1,
          display: { xs: "none", md: "flex" },
          flexDirection: "column",
          bgcolor: "#0f172a",
          color: "white",
          position: "relative",
          p: 4,
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            width: "600px",
            height: "600px",
            background:
              "radial-gradient(circle, rgba(59,130,246,0.15) 0%, rgba(59,130,246,0) 70%)",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            zIndex: 0,
          }}
        />

        <Box
          sx={{
            position: "absolute",
            top: 40,
            left: 40,
            display: "flex",
            alignItems: "center",
            gap: 1,
            zIndex: 10,
          }}
        >
          <Box
            sx={{
              width: 32,
              height: 32,
              background: "linear-gradient(135deg, #60a5fa, #3b82f6)",
              borderRadius: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: "rotate(-15deg)",
            }}
          >
            <LayersIcon
              sx={{ color: "white", transform: "rotate(15deg)", fontSize: 20 }}
            />
          </Box>
          <Typography variant="h6" fontWeight="700" sx={{ letterSpacing: 0.5 }}>
            FileSharer
          </Typography>
        </Box>

        <Box
          component="img"
          src="/hero_picture.png"
          alt="Illustration"
          sx={{
            width: "200%",
            maxWidth: 1000,
            zIndex: 1,
            filter: "drop-shadow(0 20px 40px rgba(0, 0, 0, 0.4))",
          }}
        />

        <Box
          sx={{
            position: "absolute",
            bottom: 40,
            left: 40,
            display: "flex",
            alignItems: "center",
            gap: 2,
            zIndex: 10,
          }}
        >
          <LockOutlinedIcon fontSize="small" sx={{ color: "#94a3b8" }} />
          <Typography variant="body2" color="#94a3b8">
            Secure & fast file sharing
          </Typography>
        </Box>
      </Box>

      {/* Right Panel */}
      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          p: { xs: 4, sm: 8, md: 12 },
          bgcolor: "#ffffff",
        }}
      >
        <Box sx={{ width: "100%", maxWidth: 420 }}>
          <Typography
            variant="h4"
            fontWeight="800"
            sx={{ color: "#0f172a", mb: 1, letterSpacing: "-0.02em" }}
          >
            {title}
          </Typography>
          <Typography variant="body1" sx={{ color: "#64748b", mb: 4 }}>
            {subtitle}
          </Typography>
          <Box
            sx={{
              width: 48,
              height: 4,
              bgcolor: "#3b82f6",
              borderRadius: 2,
              mb: 4,
            }}
          />

          {children}
        </Box>
      </Box>
    </Box>
  );
}
