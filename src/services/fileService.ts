// ===============================
// 📁 File Service
// ===============================

import { FileInfo, FileUploadResponse, FileInfoResponse } from "../types/file";

const API_URL = "http://localhost:8082/api/files";

// ===============================
// 📌 ۱) آپلود فایل
// POST /api/files/upload
// ===============================
export async function uploadFile(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch(`${API_URL}/upload`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    throw new Error("Failed to upload file");
  }

  const json: FileUploadResponse = await res.json();

  if (json.failed || !json.succeeded) {
    throw new Error(json.message || "Failed to upload file");
  }

  return json.data; // Returns UUID of uploaded file
}

// ===============================
// 📌 ۲) دریافت اطلاعات فایل
// GET /api/files/info/{id}
// ===============================
export async function getFileInfo(fileId: string): Promise<FileInfo> {
  const res = await fetch(`${API_URL}/info/${fileId}`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to get file info");
  }

  const json: FileInfoResponse = await res.json();

  if (json.failed || !json.succeeded) {
    throw new Error(json.message || "Failed to get file info");
  }

  return json.data;
}

// ===============================
// 📌 ۳) دریافت URL دانلود فایل
// GET /api/files/download/{id}
// ===============================
export function getFileDownloadUrl(fileId: string): string {
  return `${API_URL}/download/${fileId}`;
}

// ===============================
// 📌 ۴) دانلود فایل به صورت Blob
// ===============================
export async function downloadFile(fileId: string): Promise<Blob> {
  const res = await fetch(`${API_URL}/download/${fileId}`, {
    method: "GET",
  });

  if (!res.ok) {
    throw new Error("Failed to download file");
  }

  return await res.blob();
}

// ===============================
// 📌 ۵) دانلود و ذخیره فایل در دستگاه کاربر
// ===============================
export async function downloadAndSaveFile(
  fileId: string,
  fileName?: string
): Promise<void> {
  const blob = await downloadFile(fileId);
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = fileName || "download";
  document.body.appendChild(link);
  link.click();

  // Cleanup
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

// ===============================
// 📌 ۶) حذف فایل (اگر API داشته باشد)
// DELETE /api/files/{id}
// ===============================
export async function deleteFile(fileId: string): Promise<boolean> {
  const res = await fetch(`${API_URL}/${fileId}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    throw new Error("Failed to delete file");
  }

  return true;
}

// ===============================
// 📌 ۷) تبدیل File به Base64 (برای پیش‌نمایش)
// ===============================
export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
}

// ===============================
// 📌 ۸) فرمت سایز فایل
// ===============================
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
}

// ===============================
// 📌 ۹) بررسی نوع فایل تصویر
// ===============================
export function isImageFile(file: File): boolean {
  return file.type.startsWith("image/");
}

// ===============================
// 📌 ۱۰) بررسی حجم فایل
// ===============================
export function validateFileSize(file: File, maxSizeMB: number = 5): boolean {
  const maxSizeBytes = maxSizeMB * 1024 * 1024;
  return file.size <= maxSizeBytes;
}
