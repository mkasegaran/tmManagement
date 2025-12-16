import { useState, useCallback } from "react";
import { toast } from "sonner";
import {
  uploadFile,
  getFileInfo,
  getFileDownloadUrl,
  downloadAndSaveFile,
  deleteFile,
} from "@/src/services/fileService";
import { FileInfo } from "@/src/types/file";

export const useFiles = () => {
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);

  /**
   * آپلود فایل و دریافت UUID
   */
  const upload = useCallback(async (file: File): Promise<string | null> => {
    setUploading(true);
    try {
      const fileId = await uploadFile(file);
      toast.success("فایل با موفقیت آپلود شد");
      return fileId;
    } catch (error) {
      console.error("Upload error:", error);
      toast.error("خطا در آپلود فایل");
      return null;
    } finally {
      setUploading(false);
    }
  }, []);

  /**
   * دریافت اطلاعات فایل
   */
  const fetchFileInfo = useCallback(
    async (fileId: string): Promise<FileInfo | null> => {
      setLoading(true);
      try {
        const info = await getFileInfo(fileId);
        return info;
      } catch (error) {
        console.error("Get file info error:", error);
        toast.error("خطا در دریافت اطلاعات فایل");
        return null;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  /**
   * دریافت لینک دانلود فایل
   */
  const getDownloadUrl = useCallback((fileId: string): string => {
    return getFileDownloadUrl(fileId);
  }, []);

  /**
   * دانلود و ذخیره فایل
   */
  const download = useCallback(
    async (fileId: string, fileName?: string): Promise<void> => {
      setLoading(true);
      try {
        await downloadAndSaveFile(fileId, fileName);
        toast.success("فایل با موفقیت دانلود شد");
      } catch (error) {
        console.error("Download error:", error);
        toast.error("خطا در دانلود فایل");
      } finally {
        setLoading(false);
      }
    },
    []
  );

  /**
   * حذف فایل
   */
  const remove = useCallback(async (fileId: string): Promise<boolean> => {
    setLoading(true);
    try {
      await deleteFile(fileId);
      toast.success("فایل با موفقیت حذف شد");
      return true;
    } catch (error) {
      console.error("Delete error:", error);
      toast.error("خطا در حذف فایل");
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    uploading,
    loading,
    upload,
    fetchFileInfo,
    getDownloadUrl,
    download,
    remove,
  };
};
