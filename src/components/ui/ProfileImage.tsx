"use client";

import { useState, useMemo } from "react";
import { User as UserIcon, Loader2 } from "lucide-react";
import { getFileDownloadUrl } from "@/src/services/fileService";
import { cn } from "@/src/lib/utils";

interface ProfileImageProps {
  /**
   * Profile image UUID or full URL
   */
  src?: string | null;

  /**
   * Alternative text for the image
   */
  alt?: string;

  /**
   * Size of the profile image
   */
  size?: "xs" | "sm" | "md" | "lg" | "xl";

  /**
   * Custom className
   */
  className?: string;

  /**
   * Whether to show a border
   */
  bordered?: boolean;

  /**
   * Fallback initials if no image (e.g., "JD" for John Doe)
   */
  fallbackInitials?: string;
}

const sizeClasses = {
  xs: "w-6 h-6 text-[8px]",
  sm: "w-8 h-8 text-xs",
  md: "w-10 h-10 text-sm",
  lg: "w-16 h-16 text-lg",
  xl: "w-24 h-24 text-2xl",
};

const iconSizes = {
  xs: "w-3 h-3",
  sm: "w-4 h-4",
  md: "w-5 h-5",
  lg: "w-8 h-8",
  xl: "w-12 h-12",
};

export default function ProfileImage({
  src,
  alt = "Profile",
  size = "md",
  className,
  bordered = false,
  fallbackInitials,
}: ProfileImageProps) {
  const [loadStatus, setLoadStatus] = useState<"loading" | "loaded" | "error">(
    "loading"
  );

  // Compute imageUrl from src
  const imageUrl = useMemo(() => {
    if (!src) return null;
    // Check if it's a UUID or a full URL
    const isUUID =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
        src
      );
    return isUUID ? getFileDownloadUrl(src) : src;
  }, [src]);

  const handleLoad = () => {
    setLoadStatus("loaded");
  };

  const handleError = () => {
    setLoadStatus("error");
  };

  const loading = loadStatus === "loading" && !!src;
  const error = loadStatus === "error";

  return (
    <div
      className={cn(
        "relative rounded-full overflow-hidden flex items-center justify-center",
        "bg-gray-100 dark:bg-gray-800",
        bordered && "ring-2 ring-white dark:ring-gray-700 shadow-md",
        sizeClasses[size],
        className
      )}
    >
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 dark:bg-gray-800">
          <Loader2
            className={cn("animate-spin text-gray-400", iconSizes[size])}
          />
        </div>
      )}

      {imageUrl && !error ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={imageUrl}
          src={imageUrl}
          alt={alt}
          onLoad={handleLoad}
          onError={handleError}
          className={cn("w-full h-full object-cover", loading && "opacity-0")}
        />
      ) : fallbackInitials ? (
        <span className="font-bold text-gray-500 dark:text-gray-400 uppercase">
          {fallbackInitials}
        </span>
      ) : (
        <UserIcon
          className={cn("text-gray-400 dark:text-gray-500", iconSizes[size])}
        />
      )}
    </div>
  );
}
