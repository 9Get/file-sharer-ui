import { useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import apiClient from "../api/axios";
import { useAuthStore } from "../store/authStore";
import {
  Box,
  Typography,
  Button,
  Checkbox,
  FormControlLabel,
  Link,
  Alert,
} from "@mui/material";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import AuthLayout from "../components/auth/AuthLayout";
import AuthInput from "../components/auth/AuthInput";
import SocialAuth from "../components/auth/SocialAuth";

export default function Login() {
  const [email, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");

  const setToken = useAuthStore((state) => state.setToken);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const response = await apiClient.post("/auth/login", { email, password, rememberMe });
      setToken(response.data.token);
      navigate("/");
    } catch (err: any) {
      setError(err.response?.data?.message || "Login failed.");
    }
  };

  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to your account">
      <Box
        component="form"
        onSubmit={handleSubmit}
        noValidate
        sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}
      >
        {error && <Alert severity="error">{error}</Alert>}

        <AuthInput
          icon={<MailOutlineIcon />}
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setUsername(e.target.value)}
        />

        <AuthInput
          icon={<LockOutlinedIcon />}
          placeholder="Enter your password"
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          endIcon={
            showPassword ? (
              <VisibilityOutlinedIcon fontSize="small" />
            ) : (
              <VisibilityOffOutlinedIcon fontSize="small" />
            )
          }
          onEndIconClick={() => setShowPassword(!showPassword)}
        />

        <Button
          type="submit"
          variant="contained"
          fullWidth
          endIcon={<ArrowForwardIcon sx={{ opacity: 0.9 }} />}
          sx={{
            mt: 1,
            py: 1.6,
            borderRadius: 3,
            textTransform: "none",
            fontSize: "1rem",
            fontWeight: 600,
            background: "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
            boxShadow: "0 8px 20px -6px rgba(59,130,246,0.5)",
            transition: "all 0.3s ease",
            "&:hover": {
              background: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)",
              transform: "translateY(-1px)",
            },
          }}
        >
          Sign In
        </Button>

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mt: 1,
          }}
        >
          <FormControlLabel
            control={
              <Checkbox
                size="small"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                sx={{ color: "#cbd5e1", "&.Mui-checked": { color: "#3b82f6" } }}
              />
            }
            label={
              <Typography variant="body2" color="#64748b">
                Remember me
              </Typography>
            }
            sx={{ margin: 0 }}
          />
          <Typography
            variant="body2"
            sx={{
              color: "#475569",
              fontWeight: 500,
              cursor: "pointer",
              "&:hover": { color: "#3b82f6" },
            }}
            component={RouterLink}
            to="/forgot-password"
          >
            Forgot password?
          </Typography>
        </Box>

        <SocialAuth />

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 1,
            mt: 4,
          }}
        >
          <Typography variant="body2" sx={{ color: "#64748b" }}>
            Don't have an account?
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: "#3b82f6",
              fontWeight: 600,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 0.5,
              "&:hover": { color: "#2563eb" },
            }}
          >
            <Link
              component={RouterLink}
              to="/register"
              variant="body2"
              underline="none"
              sx={{ display: "flex", alignItems: "center", gap: 0.5 }}
            >
              Create one <ArrowForwardIcon sx={{ fontSize: 14 }} />
            </Link>
          </Typography>
        </Box>
      </Box>
    </AuthLayout>
  );
}
