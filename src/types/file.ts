// ================================
// 📁 File Types
// ================================

/**
 * File Info response from API
 */
export interface FileInfo {
  id: string; // UUID
  fileName: string;
  contentType: string;
  downloadUrl: string;
}

/**
 * Upload response from API
 */
export interface FileUploadResponse {
  data: string; // UUID of uploaded file
  failed: boolean;
  message: string | null;
  succeeded: boolean;
  code: number;
}

/**
 * File info response from API
 */
export interface FileInfoResponse {
  data: FileInfo;
  failed: boolean;
  message: string | null;
  succeeded: boolean;
  code: number;
}
