"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { Upload, X, Loader2, ImageIcon, FileIcon } from "lucide-react";
import { Button } from "./button";
import {
  uploadFile,
  getFileDownloadUrl,
  fileToBase64,
  isImageFile,
  validateFileSize,
} from "@/src/services/fileService";
import { toast } from "sonner";
import { cn } from "@/src/lib/utils";

interface FileUploadProps {
  /**
   * Current file UUID (for editing existing records)
   */
  value?: string | null;

  /**
   * Callback when file is uploaded successfully
   */
  onChange?: (fileId: string | null) => void;

  /**
   * Label for the upload field
   */
  label?: string;

  /**
   * Accepted file types (e.g., "image/*", ".pdf,.doc")
   */
  accept?: string;

  /**
   * Maximum file size in MB
   */
  maxSizeMB?: number;

  /**
   * Whether the field is disabled
   */
  disabled?: boolean;

  /**
   * Error message to display
   */
  error?: string;

  /**
   * Custom className for the container
   */
  className?: string;

  /**
   * Whether this is specifically for profile images
   */
  isProfileImage?: boolean;

  /**
   * Placeholder text
   */
  placeholder?: string;
}

export default function FileUpload({
  value,
  onChange,
  label,
  accept = "image/*",
  maxSizeMB = 5,
  disabled = false,
  error,
  className,
  isProfileImage = false,
  placeholder = "فایل را بکشید یا کلیک کنید",
}: FileUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Set preview from existing value
  useEffect(() => {
    if (value) {
      setPreview(getFileDownloadUrl(value));
    } else {
      setPreview(null);
    }
  }, [value]);

  const handleFile = useCallback(
    async (file: File) => {
      // Validate file type for images
      if (accept === "image/*" && !isImageFile(file)) {
        toast.error("لطفاً یک فایل تصویری انتخاب کنید");
        return;
      }

      // Validate file size
      if (!validateFileSize(file, maxSizeMB)) {
        toast.error(`حجم فایل نباید بیشتر از ${maxSizeMB} مگابایت باشد`);
        return;
      }

      setUploading(true);
      setFileName(file.name);

      try {
        // Show local preview first
        if (isImageFile(file)) {
          const base64 = await fileToBase64(file);
          setPreview(base64);
        }

        // Upload to server
        const fileId = await uploadFile(file);
        onChange?.(fileId);
        toast.success("فایل با موفقیت آپلود شد");
      } catch (err) {
        console.error("Upload error:", err);
        toast.error("خطا در آپلود فایل");
        setPreview(null);
        setFileName(null);
      } finally {
        setUploading(false);
      }
    },
    [accept, maxSizeMB, onChange]
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFile(file);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (disabled || uploading) return;

    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleFile(file);
    }
  };

  const handleRemove = () => {
    onChange?.(null);
    setPreview(null);
    setFileName(null);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const handleClick = () => {
    if (!disabled && !uploading) {
      inputRef.current?.click();
    }
  };

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {label && (
        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
          {label}
        </label>
      )}

      <div
        onClick={handleClick}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={cn(
          "relative border-2 border-dashed rounded-xl transition-all duration-200 cursor-pointer",
          isProfileImage ? "w-32 h-32" : "w-full min-h-[120px]",
          dragActive
            ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20"
            : "border-gray-200 dark:border-gray-700 hover:border-indigo-400 dark:hover:border-indigo-600",
          disabled && "opacity-50 cursor-not-allowed",
          error && "border-red-500"
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          onChange={handleInputChange}
          disabled={disabled || uploading}
          className="hidden"
        />

        {uploading ? (
          // Loading State
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
            <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
            <span className="text-xs text-gray-500 dark:text-gray-400">
              در حال آپلود...
            </span>
          </div>
        ) : preview ? (
          // Preview State
          <div className="absolute inset-0 p-2">
            {isProfileImage || (accept === "image/*" && preview) ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={preview}
                alt="Preview"
                className={cn(
                  "w-full h-full object-cover rounded-lg",
                  isProfileImage && "rounded-full"
                )}
              />
            ) : (
              <div className="flex flex-col items-center justify-center h-full gap-2">
                <FileIcon className="w-10 h-10 text-gray-400" />
                <span className="text-xs text-gray-500 truncate max-w-full px-2">
                  {fileName || "فایل آپلود شده"}
                </span>
              </div>
            )}

            {/* Remove Button */}
            {!disabled && (
              <Button
                type="button"
                variant="destructive"
                size="icon"
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemove();
                }}
                className="absolute -top-2 -right-2 w-6 h-6 rounded-full shadow-lg"
              >
                <X className="w-3 h-3" />
              </Button>
            )}
          </div>
        ) : (
          // Empty State
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4">
            {isProfileImage ? (
              <ImageIcon className="w-8 h-8 text-gray-400" />
            ) : (
              <Upload className="w-8 h-8 text-gray-400" />
            )}
            <span className="text-xs text-gray-500 dark:text-gray-400 text-center">
              {placeholder}
            </span>
            <span className="text-[10px] text-gray-400">
              حداکثر {maxSizeMB} مگابایت
            </span>
          </div>
        )}
      </div>

      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
