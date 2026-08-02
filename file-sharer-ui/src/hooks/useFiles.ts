import { useState, useEffect } from "react";
import * as fileService from "../api/fileService";
import type { FileData } from "../api/fileService";

export const useFiles = () => {
  const [files, setFiles] = useState<FileData[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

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

  useEffect(() => { fetchFiles(); }, []);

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
    setFiles(prev => prev.filter(f => f.id !== id));
  };

  return { files, loading, uploading, upload, remove, fetchFiles };
};