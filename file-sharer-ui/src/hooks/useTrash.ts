import { useState, useEffect } from "react";
import * as fileService from "../api/fileService";
import type { FileData } from "../api/fileService";
import { filterAndSortFiles } from "../utils/filterFiles";

export const useTrash = () => {
  const [trashFiles, setTrashFiles] = useState<FileData[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchTrash = async () => {
    try {
      setLoading(true);
      const res = await fileService.getTrashFiles();
      setTrashFiles(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchTrash(); }, []);

  const restore = async (id: string) => {
    await fileService.restoreFile(id);
    setTrashFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const permanentDelete = async (id: string) => {
    await fileService.permanentDeleteFile(id);
    setTrashFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const filteredTrashFiles = filterAndSortFiles(trashFiles, searchQuery);

  return {
    trashFiles: filteredTrashFiles,
    loading,
    restore,
    permanentDelete,
    fetchTrash,
    searchQuery,
    setSearchQuery,
  };
};