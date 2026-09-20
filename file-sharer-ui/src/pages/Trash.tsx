import { Box, Typography, IconButton, Paper, Tooltip, CircularProgress } from "@mui/material";
import { Sidebar } from "../components/dashboard//Sidebar";
import { DashboardHeader } from "../components/dashboard//DashboardHeader";
import RestoreFromTrashIcon from "@mui/icons-material/RestoreFromTrash";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import { useFiles } from "../hooks/useFiles";
import { getCurrentUsername } from "../utils/authUtils";
import { useTrash } from "../hooks/useTrash";

export const Trash = () => {
  const {
    trashFiles,
    loading,
    restore,
    permanentDelete,
    searchQuery,
    setSearchQuery,
  } = useTrash();
  const { upload, uploading } = useFiles();
  const username = getCurrentUsername();

  return (
    <Box
      sx={{
        display: "flex",
        height: "100vh",
        bgcolor: "custom.trashPage.bg",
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
        sx={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}
      >
        <DashboardHeader
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          username={username}
        />

        <Box sx={{ flex: 1, overflowY: "auto", p: 4 }}>
          <Typography
            variant="h4"
            sx={{ color: "text.primary", fontWeight: "bold", mb: 1 }}
          >
            Trash
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary", mb: 4 }}>
            Items in the trash are automatically deleted after 30 days.
          </Typography>

          {loading ? (
            <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
              <CircularProgress />
            </Box>
          ) : trashFiles.length === 0 ? (
            <Paper
              sx={{
                bgcolor: "custom.trashPage.trashEmptyBg",
                border: `1px solid ${"custom.trashPage.trashEmptyBorder"}`,
                borderRadius: 4,
                p: 8,
                textAlign: "center",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 2,
              }}
            >
              <Box
                sx={{
                  width: 64,
                  height: 64,
                  borderRadius: "50%",
                  bgcolor: "custom.trashPage.iconBg",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#64748b",
                }}
              >
                <RestoreFromTrashIcon sx={{ fontSize: 32 }} />
              </Box>
              <Typography variant="h6" sx={{ color: "text.primary", fontWeight: 600 }}>
                Your trash is empty
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: "text.secondary", maxWidth: 300 }}
              >
                Files you delete from your drive will appear here so you can
                easily restore them.
              </Typography>
            </Paper>
          ) : (
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {trashFiles.map((file) => (
                <Paper
                  key={file.id}
                  sx={{
                    bgcolor: "trashPage.itemBg",
                    border: `1px solid ${"trashPage.itemBorder"}`,
                    p: 2,
                    borderRadius: 3,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Typography sx={{ color: "text.primary", fontWeight: 500, paddingLeft: 1 }}>
                    {file.originalFileName}
                  </Typography>
                  <Box>
                    <Tooltip title="Restore">
                      <IconButton
                        onClick={() => restore(file.id)}
                        sx={{ color: "#10b981" }}
                      >
                        <RestoreFromTrashIcon />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Delete Permanently">
                      <IconButton
                        onClick={() => {
                          if (
                            window.confirm(
                              "Delete permanently? This action cannot be undone.",
                            )
                          ) {
                            permanentDelete(file.id);
                          }
                        }}
                        sx={{ color: "#ef4444" }}
                      >
                        <DeleteForeverIcon />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </Paper>
              ))}
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
};
