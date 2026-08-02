import { Box, Typography } from "@mui/material";
import { UploadZone } from "./UploadZone";
import { FileTable } from "./FileTable";

interface MainDriveViewProps {
  files: any[];
  loading: boolean;
  uploading: boolean;
  onUpload: (file: File) => void;
  onDelete: (id: string) => void;
}

export const MainDriveView = ({
  files,
  loading,
  uploading,
  onUpload,
  onDelete,
}: MainDriveViewProps) => {
  return (
    <Box sx={{ flex: 1 }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          mb: 3,
        }}
      >
        <Box>
          <Typography variant="h4" sx={{ color: "text.primary", fontWeight: "bold" }}>
            My Drive
          </Typography>
          <Typography variant="body1" sx={{ color: "#64748b" }}>
            8 items
          </Typography>
        </Box>

        <Box sx={{ display: "flex", gap: 2 }}>
          {[
            { label: "FILES", val: "8", sub: "+2 this week", color: "#3b82f6" },
            { label: "SHARED", val: "18", sub: "3 pending", color: "#64748b" },
          ].map((item) => (
            <Box
              key={item.label}
              sx={{
                bgcolor: "custom.mainDrive.infoCardBg",
                p: 2,
                borderRadius: 3,
                border: (theme) => `1px solid ${theme.palette.custom.mainDrive.infoCardBorder}`,
                width: 120,
              }}
            >
              <Typography variant="caption" sx={{ color: "#94a3b8" }}>
                {item.label}
              </Typography>
              <Typography
                variant="h5"
                sx={{ color: "text.primary", fontWeight: "bold" }}
              >
                {item.val}
              </Typography>
              <Typography variant="caption" sx={{ color: item.color }}>
                {item.sub}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>

      <UploadZone
        onUpload={(e) => {
          const file = e.target.files?.[0];
          if (file) onUpload(file);
        }}
        uploading={uploading}
      />

      <FileTable
        files={files}
        loading={loading}
        onDownload={() => {}}
        onShare={() => {}}
        onDelete={onDelete}
        formatBytes={(b) => `${b} B`}
      />
      
    </Box>
  );
};
