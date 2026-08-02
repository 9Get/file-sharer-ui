import { useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import apiClient from "../api/axios";
import { Box, Typography, Button, Link, Alert } from "@mui/material";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import AuthLayout from "../components/auth/AuthLayout";
import AuthInput from "../components/auth/AuthInput";
import SocialAuth from "../components/auth/SocialAuth";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      await apiClient.post("/auth/register", { username, email, password });
      navigate("/login");
    } catch (err: any) {
      setError(err.response?.data?.message || "Registration failed. Please try again.");
    }
  };

  return (
    <AuthLayout title="Create account" subtitle="Sign up to get started">
      <Box component="form" onSubmit={handleSubmit} noValidate sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
        {error && <Alert severity="error">{error}</Alert>}

        <AuthInput
          icon={<PersonOutlineIcon />}
          placeholder="Enter your name"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <AuthInput
          icon={<MailOutlineIcon />}
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <AuthInput
          icon={<LockOutlinedIcon />}
          placeholder="Enter password"
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          endIcon={showPassword ? <VisibilityOutlinedIcon fontSize="small" /> : <VisibilityOffOutlinedIcon fontSize="small" />}
          onEndIconClick={() => setShowPassword(!showPassword)}
        />

        <AuthInput
          icon={<LockOutlinedIcon />}
          placeholder="Confirm password"
          type={showConfirmPassword ? "text" : "password"}
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          endIcon={showConfirmPassword ? <VisibilityOutlinedIcon fontSize="small" /> : <VisibilityOffOutlinedIcon fontSize="small" />}
          onEndIconClick={() => setShowConfirmPassword(!showConfirmPassword)}
        />

        <Button
          type="submit"
          variant="contained"
          fullWidth
          endIcon={<ArrowForwardIcon sx={{ opacity: 0.9 }} />}
          sx={{
            mt: 1, py: 1.6, borderRadius: 3, textTransform: "none", fontSize: "1rem", fontWeight: 600,
            background: "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)", boxShadow: "0 8px 20px -6px rgba(59,130,246,0.5)",
            transition: "all 0.3s ease", "&:hover": { background: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)", transform: "translateY(-1px)" },
          }}
        >
          Create Account
        </Button>

        <SocialAuth />

        <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 1, mt: 3 }}>
          <Typography variant="body2" sx={{ color: "#64748b" }}>Already have an account?</Typography>
          <Typography variant="body2" sx={{ color: "#3b82f6", fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", transition: "color 0.2s", "&:hover": { color: "#2563eb" } }}>
            <Link component={RouterLink} to="/login" underline="none" color="inherit">
              Sign in
            </Link>
          </Typography>
        </Box>
      </Box>
    </AuthLayout>
  );
}