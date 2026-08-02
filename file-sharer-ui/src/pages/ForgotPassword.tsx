import { useState } from "react";
import { Box, Typography, TextField, Button, Alert } from "@mui/material";
import apiClient from "../api/axios";
import AuthLayout from "../components/auth/AuthLayout";
import AuthInput from "../components/auth/AuthInput";
import MailOutlineIcon from "@mui/icons-material/MailOutline";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiClient.post("/auth/forgot-password", { email });
      setMessage("If this email exists, we've sent you a reset link.");
      setError("");
    } catch {
      setError("Something went wrong.");
    }
  };

  return (
    <AuthLayout title="Reset password" subtitle="Enter your email to receive a reset link">
      <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {message && <Alert severity="success">{message}</Alert>}
        {error && <Alert severity="error">{error}</Alert>}
        
        <AuthInput
          icon={<MailOutlineIcon />}
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        
        <Button type="submit" variant="contained" fullWidth sx={{ py: 1.5, borderRadius: 3 }}>
          Send Reset Link
        </Button>
      </Box>
    </AuthLayout>
  );
}