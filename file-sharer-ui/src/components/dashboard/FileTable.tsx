import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, IconButton, CircularProgress } from "@mui/material";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import ShareOutlinedIcon from "@mui/icons-material/ShareOutlined";
import DownloadOutlinedIcon from "@mui/icons-material/DownloadOutlined";
import type { FileData } from "../../api/fileService";

interface FileTableProps {
  files: FileData[];
  loading: boolean;
  onDownload: (id: string, name: string) => void;
  onShare: (id: string) => void;
  onDelete: (id: string) => void;
  formatBytes: (bytes: number) => string;
}

export const FileTable = ({ files, loading, onDownload, onShare, onDelete, formatBytes }: FileTableProps) => (
  <TableContainer component={Paper} sx={{ borderRadius: 3, boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" }}>
    <Table sx={{ minWidth: 650, tableLayout: "fixed" }}>
      <colgroup>
        <col style={{ width: "40%" }} />
        <col style={{ width: "15%" }} />
        <col style={{ width: "15%" }} />
        <col style={{ width: "15%" }} />
        <col style={{ width: "15%" }} />
      </colgroup>

      <TableHead sx={{ bgcolor: "custom.mainDrive.filesListHeadBg" }}>
        <TableRow>
          <TableCell sx={{ fontWeight: "bold", color: "custom.mainDrive.filesListHeadTextColor", textAlign: "center", textTransform: "uppercase" }}>File Name</TableCell>
          <TableCell sx={{ fontWeight: "bold", color: "custom.mainDrive.filesListHeadTextColor", textAlign: "center", textTransform: "uppercase" }}>Size</TableCell>
          <TableCell sx={{ fontWeight: "bold", color: "custom.mainDrive.filesListHeadTextColor", textAlign: "center", textTransform: "uppercase" }}>Uploaded At</TableCell>
          <TableCell sx={{ fontWeight: "bold", color: "custom.mainDrive.filesListHeadTextColor", textAlign: "center", textTransform: "uppercase" }}>Modified</TableCell>
          <TableCell sx={{ fontWeight: "bold", color: "custom.mainDrive.filesListHeadTextColor", textAlign: "center", textTransform: "uppercase" }}>Actions</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {loading ? (
          <TableRow><TableCell colSpan={5} align="center"><CircularProgress /></TableCell></TableRow>
        ) : files.map((file) => (
          <TableRow key={file.id} hover>
            <TableCell sx={{ color: "text.primary", textAlign: "center", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              {file.originalFileName}
            </TableCell>
            <TableCell sx={{ color: "#64748b", textAlign: "center" }}>{formatBytes(file.fileSize)}</TableCell>
            <TableCell sx={{ color: "#64748b", textAlign: "center" }}>{new Date(file.uploadDate).toLocaleDateString()}</TableCell>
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