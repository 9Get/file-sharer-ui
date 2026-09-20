import type { FileData } from "../api/fileService";

export const filterAndSortFiles = (files: FileData[], searchQuery: string): FileData[] => {
  const query = searchQuery.toLowerCase().trim();
  
  return files
    .filter((file) => file.originalFileName.toLowerCase().includes(query))
    .sort((a, b) => {
      if (!query) return 0;
      const nameA = a.originalFileName.toLowerCase();
      const nameB = b.originalFileName.toLowerCase();
      const startsWithA = nameA.startsWith(query);
      const startsWithB = nameB.startsWith(query);
      if (startsWithA && !startsWithB) return -1;
      if (!startsWithA && startsWithB) return 1;
      return nameA.localeCompare(nameB);
    });
};