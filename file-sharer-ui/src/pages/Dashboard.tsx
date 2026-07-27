import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import { useThemeStore } from "../store/themeStore";
import apiClient from "../api/axios";
import { UploadZone } from "../components/dashboard/UploadZone";
import { FileTable } from "../components/dashboard/FileTable";

import {
  Box,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  IconButton,
  Snackbar,
  Alert,
} from "@mui/material";

import InsertDriveFileOutlinedIcon from "@mui/icons-material/InsertDriveFileOutlined";
import LogoutIcon from "@mui/icons-material/Logout";
import StorageIcon from "@mui/icons-material/Storage";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";

interface FileData {
  id: string;
  originalFileName: string;
  contentType: string;
  fileSize: number;
  uploadDate: string;
}

export default function Dashboard() {
  const [files, setFiles] = useState<FileData[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error",
  });

  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  const fetchFiles = async () => {
    try {
      setLoading(true);
      const response = await apiClient.get<FileData[]>("/files");
      setFiles(response.data);
    } catch (error) {
      showSnackbar("Failed to load files", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFiles();
  }, []);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      setUploading(true);
      await apiClient.post("/files/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      showSnackbar("File uploaded successfully!", "success");
      fetchFiles();
    } catch (error) {
      showSnackbar("Upload failed", "error");
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await apiClient.delete(`/files/${id}`);
      showSnackbar("File deleted", "success");
      setFiles(files.filter((f) => f.id !== id));
    } catch (error) {
      showSnackbar("Failed to delete file", "error");
    }
  };

  const handleShare = async (id: string) => {
    try {
      const response = await apiClient.post(`/files/${id}/share`);
      const publicUrl = response.data.publicUrl;
      navigator.clipboard.writeText(publicUrl);
      showSnackbar("Public link copied to clipboard!", "success");
    } catch (error) {
      showSnackbar("Failed to generate link", "error");
    }
  };

  const handleDownload = async (id: string, fileName: string) => {
    try {
      const response = await apiClient.get(`/files/${id}/download`, {
        responseType: "blob",
      });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", fileName);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      showSnackbar("Download failed", "error");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const showSnackbar = (message: string, severity: "success" | "error") => {
    setSnackbar({ open: true, message, severity });
  };

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const totalStorageUsed = files.reduce((acc, file) => acc + file.fileSize, 0);

  const mode = useThemeStore((state) => state.mode);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default", pb: 10 }}>
      {/* Header */}
      <Box
        sx={{
          bgcolor: "custom.headerBg",
          color: "custom.logoTextColor",
          px: 4,
          py: 2,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography variant="h6" fontWeight="bold">
          FileShare Dashboard
        </Typography>

        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <IconButton onClick={toggleTheme} color="inherit">
            {mode === "dark" ? <Brightness7Icon /> : <Brightness4Icon />}
          </IconButton>
          <Button
            color="inherit"
            onClick={handleLogout}
            startIcon={<LogoutIcon />}
          >
            Logout
          </Button>
        </Box>
      </Box>

      <Box sx={{ maxWidth: 1200, mx: "auto", mt: 4, px: 3 }}>
        {/* Statistics Row */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={4}>
            <Card
              sx={{
                borderRadius: 3,
                boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
              }}
            >
              <CardContent
                sx={{ display: "flex", alignItems: "center", gap: 2 }}
              >
                <Box
                  sx={{
                    p: 2,
                    bgcolor: "custom.blueBg",
                    borderRadius: 2,
                    color: "custom.blueText",
                  }}
                >
                  <InsertDriveFileOutlinedIcon />
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Total Files
                  </Typography>
                  <Typography variant="h5" fontWeight="bold">
                    {files.length}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Card
              sx={{
                borderRadius: 3,
                boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
              }}
            >
              <CardContent
                sx={{ display: "flex", alignItems: "center", gap: 2 }}
              >
                <Box
                  sx={{
                    p: 2,
                    bgcolor: "custom.greenBg",
                    borderRadius: 2,
                    color: "custom.greenText",
                  }}
                >
                  <StorageIcon />
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Storage Used
                  </Typography>
                  <Typography variant="h5" fontWeight="bold">
                    {formatBytes(totalStorageUsed)}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Upload Zone */}
        <UploadZone onUpload={handleUpload} uploading={uploading} />

        {/* Files Table */}
        <Typography
          variant="h6"
          fontWeight="bold"
          sx={{ mb: 2, color: "text.primary" }}
        >
          Your Files
        </Typography>

        <FileTable 
           files={files} 
           loading={loading} 
           onDownload={handleDownload} 
           onShare={handleShare} 
           onDelete={handleDelete}
           formatBytes={formatBytes}
        />
      </Box>

      {/* Snackbar for Notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
