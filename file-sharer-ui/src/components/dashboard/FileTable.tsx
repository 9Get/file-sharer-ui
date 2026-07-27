import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, IconButton, Tooltip, CircularProgress } from "@mui/material";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import ShareOutlinedIcon from "@mui/icons-material/ShareOutlined";
import DownloadOutlinedIcon from "@mui/icons-material/DownloadOutlined";

interface FileTableProps {
  files: any[];
  loading: boolean;
  onDownload: (id: string, name: string) => void;
  onShare: (id: string) => void;
  onDelete: (id: string) => void;
  formatBytes: (bytes: number) => string;
}

export const FileTable = ({ files, loading, onDownload, onShare, onDelete, formatBytes }: FileTableProps) => (
  <TableContainer component={Paper} sx={{ borderRadius: 3, boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" }}>
    <Table sx={{ minWidth: 650, tableLayout: "fixed" }}>
      <TableHead sx={{ bgcolor: "custom.filesListHeadBg" }}>
        <TableRow>
          <TableCell sx={{ color: "custom.filesListHeadTextColor", textAlign: "center" }}>File Name</TableCell>
          <TableCell sx={{ color: "custom.filesListHeadTextColor", textAlign: "center" }}>Size</TableCell>
          <TableCell sx={{ color: "custom.filesListHeadTextColor", textAlign: "center" }}>Uploaded At</TableCell>
          <TableCell sx={{ color: "custom.filesListHeadTextColor", textAlign: "center" }}>Actions</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {loading ? (
          <TableRow><TableCell colSpan={4} align="center"><CircularProgress /></TableCell></TableRow>
        ) : files.map((file) => (
          <TableRow key={file.id} hover>
            <TableCell sx={{ color: "text.primary", textAlign: "center" }}>{file.originalFileName}</TableCell>
            <TableCell sx={{ color: "#64748b", textAlign: "center" }}>{formatBytes(file.fileSize)}</TableCell>
            <TableCell sx={{ color: "#64748b", textAlign: "center" }}>{new Date(file.uploadDate).toLocaleDateString()}</TableCell>
            <TableCell align="center">
              <IconButton onClick={() => onDownload(file.id, file.originalFileName)} sx={{ color: "#3b82f6" }}><DownloadOutlinedIcon /></IconButton>
              <IconButton onClick={() => onShare(file.id)} sx={{ color: "#10b981" }}><ShareOutlinedIcon /></IconButton>
              <IconButton onClick={() => onDelete(file.id)} sx={{ color: "#ef4444" }}><DeleteOutlineIcon /></IconButton>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </TableContainer>
);