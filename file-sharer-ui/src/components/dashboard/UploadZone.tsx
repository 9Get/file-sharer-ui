import { Box, Typography, Button, CircularProgress } from "@mui/material";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";

interface UploadZoneProps {
  onUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  uploading: boolean;
}

export const UploadZone = ({ onUpload, uploading }: UploadZoneProps) => (
  <Box sx={{ border: "2px dashed #cbd5e1", borderRadius: 3, p: 6, textAlign: "center", bgcolor: "custom.uploadZoneBg", mb: 4 }}>
    <CloudUploadOutlinedIcon sx={{ fontSize: 48, color: "#94a3b8", mb: 2 }} />
    <Typography variant="h6" color="text.primary" gutterBottom>Upload a new file</Typography>
    <Button variant="contained" component="label" disabled={uploading}>
      {uploading ? <CircularProgress size={24} /> : "Select File"}
      <input type="file" hidden onChange={onUpload} />
    </Button>
  </Box>
);