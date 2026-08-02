import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Box, Typography, Button, Alert } from "@mui/material";
import apiClient from "../api/axios";
import AuthLayout from "../components/auth/AuthLayout";
import AuthInput from "../components/auth/AuthInput";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";

export default function ResetPassword() {
  const [password, setPassword] = useState("");
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const token = searchParams.get("token");
  const email = searchParams.get("email");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiClient.post("/auth/reset-password", { email, token, newPassword: password });
      navigate("/login");
    } catch {
      alert("Failed to reset password.");
    }
  };

  return (
    <AuthLayout title="New password" subtitle="Enter your new password">
      <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <AuthInput
          icon={<LockOutlinedIcon />}
          placeholder="New password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Button type="submit" variant="contained" fullWidth sx={{ py: 1.5, borderRadius: 3 }}>
          Save Password
        </Button>
      </Box>
    </AuthLayout>
  );
}