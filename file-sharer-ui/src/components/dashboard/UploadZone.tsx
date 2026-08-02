import { Box, Typography, CircularProgress } from "@mui/material";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";

interface UploadZoneProps {
  onUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  uploading: boolean;
}

export const UploadZone = ({ onUpload, uploading }: UploadZoneProps) => (
  <Box
    component="label"
    sx={{
      display: "block",
      border: (theme) => `2px dashed ${theme.palette.custom.mainDrive.uploadZoneBorder}`,
      borderRadius: 4,
      p: 6,
      textAlign: "center",
      bgcolor: "custom.mainDrive.uploadZoneBg",
      mb: 4,
      cursor: "pointer",
      transition:
  "transform .2s ease-in-out, box-shadow .2s ease-in-out",
      "&:hover": {
        borderColor: "#3b82f6",
        transform: "translateY(-2px)",
        bgcolor: "custom.mainDrive.uploadZoneHoverBg",
      },
    }}
  >
    <input type="file" hidden onChange={onUpload} disabled={uploading} />

    <Box
      sx={{
        width: 64,
        height: 64,
        borderRadius: "50%",
        bgcolor: "custom.mainDrive.uploadIconBg",
        color: "#3b82f6",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        mx: "auto",
        mb: 1,
      }}
    >
      {uploading ? (
        <CircularProgress size={24} color="inherit" />
      ) : (
        <CloudUploadOutlinedIcon fontSize="large"/>
      )}
    </Box>

    <Typography variant="h6" sx={{ color: "text.primary", fontWeight: 600, mb: 0.5 }}>
      {uploading ? "Uploading..." : "Drag & drop files here"}
    </Typography>

    <Typography variant="body2" sx={{ color: "#64748b" }}>
      or click to browse &middot; Max 500 MB
    </Typography>
  </Box>
);
