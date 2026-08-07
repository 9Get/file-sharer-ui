import { Box, Typography } from "@mui/material";
import { UploadZone } from "./UploadZone";
import { FileTable } from "./FileTable";
import type { FileData } from "../../api/fileService";

interface MainDriveViewProps {
  files: FileData[];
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
  const totalFiles = files.length;

  const sharedFilesCount = files.filter((file) => file.isPublic).length;

  const oneWeekAgo = new Date();
  oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
  const filesUploadedThisWeek = files.filter(
    (file) => new Date(file.uploadDate) >= oneWeekAgo,
  ).length;

  const stats = [
    {
      label: "FILES",
      val: totalFiles.toString(),
      sub: `+${filesUploadedThisWeek} this week`,
      color: "#3b82f6",
    },
    {
      label: "SHARED",
      val: sharedFilesCount.toString(),
      sub: `${sharedFilesCount} active`,
      color: "#64748b",
    },
  ];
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
          <Typography
            variant="h4"
            sx={{ color: "text.primary", fontWeight: "bold" }}
          >
            My Drive
          </Typography>
          <Typography variant="body1" sx={{ color: "#64748b" }}>
            8 items
          </Typography>
        </Box>

        <Box sx={{ display: "flex", gap: 2 }}>
          {stats.map((item) => (
            <Box
              key={item.label}
              sx={{
                bgcolor: "custom.mainDrive.infoCardBg",
                p: 2,
                borderRadius: 3,
                border: (theme) =>
                  `1px solid ${theme.palette.custom.mainDrive.infoCardBorder}`,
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

      <UploadZone onUpload={(file) => onUpload(file)} uploading={uploading} />

      <FileTable
        files={files}
        loading={loading}
        onDownload={() => {}}
        onShare={() => {}}
        onDelete={onDelete}
        formatBytes={(bytes) => {
          if (bytes === 0) return "0 Bytes";
          const k = 1024;
          const sizes = ["Bytes", "KB", "MB", "GB"];
          const i = Math.floor(Math.log(bytes) / Math.log(k));
          return (
            parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
          );
        }}
      />
    </Box>
  );
};
