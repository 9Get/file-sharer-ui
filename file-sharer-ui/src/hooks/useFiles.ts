import { useState, useEffect } from "react";
import * as fileService from "../api/fileService";
import type { FileData } from "../api/fileService";

export const useFiles = () => {
  const [files, setFiles] = useState<FileData[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchFiles = async () => {
    try {
      setLoading(true);
      const response = await fileService.getFiles();
      setFiles(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFiles();
  }, []);

  const upload = async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    setUploading(true);
    try {
      await fileService.uploadFile(formData);
      await fetchFiles();
    } finally {
      setUploading(false);
    }
  };

  const remove = async (id: string) => {
    await fileService.deleteFile(id);
    setFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const download = async (id: string, fileName: string) => {
    try {
      const response = await fileService.downloadFile(id);
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", fileName);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error("Download failed", error);
    }
  };

  const share = async (id: string) => {
    try {
      const response = await fileService.createShareLink(id);
      navigator.clipboard.writeText(response.data.publicUrl);
      alert("Public link copied to clipboard!");
    } catch (error) {
      console.error("Failed to generate link", error);
    }
  };

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const filteredFiles = files
    .filter((file) =>
      file.originalFileName
        .toLowerCase()
        .includes(searchQuery.toLowerCase().trim()),
    )
    .sort((a, b) => {
      const query = searchQuery.toLowerCase().trim();
      if (!query) return 0;

      const nameA = a.originalFileName.toLowerCase();
      const nameB = b.originalFileName.toLowerCase();

      const startsWithA = nameA.startsWith(query);
      const startsWithB = nameB.startsWith(query);

      if (startsWithA && !startsWithB) return -1;
      if (!startsWithA && startsWithB) return 1;

      return nameA.localeCompare(nameB);
    });

  return {
    files: filteredFiles,
    rawFilesCount: files.length,
    loading,
    uploading,
    upload,
    remove,
    fetchFiles,
    searchQuery,
    setSearchQuery,
    download,
    share,
    formatBytes,
  };
};
