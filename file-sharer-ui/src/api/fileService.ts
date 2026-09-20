import apiClient from './axios';

export interface FileData {
  id: string;
  originalFileName: string;
  contentType: string;
  fileSize: number;
  uploadDate: string;
  isPublic?: boolean;
}

export const getFiles = () => apiClient.get<FileData[]>('/files');

export const uploadFile = (formData: FormData) => 
  apiClient.post('/files/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

export const deleteFile = (fileId: string) => apiClient.delete(`/files/${fileId}`);

export const createShareLink = (fileId: string) => 
  apiClient.post<{ publicUrl: string }>(`/files/${fileId}/share`);

export const revokeShareLink = (fileId: string) => apiClient.delete(`/files/${fileId}/share`);

export const downloadFile = (fileId: string) => 
  apiClient.get(`/files/${fileId}/download`, { responseType: 'blob' });

export const getTrashFiles = () => apiClient.get<FileData[]>('/files/trash');

export const restoreFile = (fileId: string) => apiClient.post(`/files/${fileId}/restore`);

export const permanentDeleteFile = (fileId: string) => apiClient.delete(`/files/${fileId}/permanent`);