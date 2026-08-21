import { Box, Typography } from "@mui/material";
import { Sidebar } from "../components/dashboard/Sidebar";
import { DashboardHeader } from "../components/dashboard/DashboardHeader";
import { StorageCard } from "../components/dashboard/StorageСard";
import { RecentActivity } from "../components/dashboard/RecentActivityCard";
import { MainDriveView } from "../components/dashboard/MainDriveView";
import { useFiles } from "../hooks/useFiles";
import { getCurrentUsername } from "../utils/authUtils";

export const DashboardNew = () => {
  const {
    files,
    loading,
    uploading,
    upload,
    remove,
    searchQuery,
    setSearchQuery,
    download,
    share,
    formatBytes,
  } = useFiles();

  const username = getCurrentUsername();

  return (
    <Box
      sx={{
        display: "flex",
        height: "100vh",
        bgcolor: "custom.mainDrive.bg",
        overflow: "hidden",
      }}
    >
      <Sidebar
        onUpload={(e) => {
          const file = e.target.files?.[0];
          if (file) upload(file);
        }}
        uploading={uploading}
      />

      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          minWidth: 0,
        }}
      >
        <DashboardHeader
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          username={username}
        />

        <Box
          sx={{
            flex: 1,
            display: "flex",
            flexDirection: {
              xs: "column",
              lg: "row",
            },
            minHeight: 0,
            overflow: "hidden",
          }}
        >
          <Box
            sx={{
              flex: 1,
              overflowY: "auto",
              p: {
                xs: 2,
                md: 3,
                lg: 4,
              },
              minWidth: 0,
              display: "flex",
              flexDirection: {
                xs: "column",
                lg: "row",
              },
              gap: 4,
            }}
          >
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <MainDriveView
                files={files}
                loading={loading}
                uploading={uploading}
                onUpload={upload}
                onDelete={remove}
                onDownload={download}
                onShare={share}
                formatBytes={formatBytes}
              />
            </Box>

            <Box
              sx={{
                width: {
                  xs: "100%",
                  lg: 320,
                  xl: 360,
                },
                flexShrink: 0,
                display: "flex",
                flexDirection: "column",
                gap: 2,
              }}
            >
              <StorageCard />
              <RecentActivity />

              <Box
                sx={{
                  p: 3,
                  borderRadius: 4,
                  border: (theme) =>
                    `1px solid ${theme.palette.custom.mainDrive.infoCardBorder}`,
                  bgcolor: "custom.mainDrive.infoCardBg",
                }}
              >
                <Typography variant="h6" fontWeight="bold" color="text.primary">
                  Upcoming Feature
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
