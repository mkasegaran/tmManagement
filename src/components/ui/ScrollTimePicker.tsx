"use client";

import { useEffect, useRef } from "react";

interface ScrollTimePickerProps {
  hour: number;
  minute: number;
  onChange: (h: number, m: number) => void;
}

export default function ScrollTimePicker({
  hour,
  minute,
  onChange,
}: ScrollTimePickerProps) {
  const hourRef = useRef<HTMLDivElement>(null);
  const minRef = useRef<HTMLDivElement>(null);

  const hours = Array.from({ length: 24 }, (_, i) => i);
  const minutes = Array.from({ length: 60 }, (_, i) => i);

  // تنظیم scroll اولیه
  useEffect(() => {
    if (hourRef.current) hourRef.current.scrollTop = hour * 40;
    if (minRef.current) minRef.current.scrollTop = minute * 40;
  }, [hour, minute]);

  const handleScroll = (
    ref: React.RefObject<HTMLDivElement>,
    type: "h" | "m"
  ) => {
    if (!ref.current) return;

    const index = Math.round(ref.current.scrollTop / 40);
    const newIndex = Math.min(Math.max(index, 0), type === "h" ? 23 : 59);

    if (type === "h") onChange(newIndex, minute);
    else onChange(hour, newIndex);
  };

  return (
    <div className="flex gap-4 justify-center mt-3">
      {/* HOURS */}
      <div
        className="w-16 h-40 relative overflow-y-scroll no-scrollbar"
        ref={hourRef}
        onScroll={() => handleScroll(hourRef, "h")}
      >
        <div className="absolute top-[80px] left-0 w-full h-10 bg-blue-100/30 rounded"></div>
        {hours.map((h) => (
          <div
            key={h}
            className={`h-10 flex items-center justify-center text-lg ${
              h === hour ? "font-bold text-blue-600" : "text-gray-600"
            }`}
          >
            {String(h).padStart(2, "0")}
          </div>
        ))}
      </div>

      {/* MINUTES */}
      <div
        className="w-16 h-40 relative overflow-y-scroll no-scrollbar"
        ref={minRef}
        onScroll={() => handleScroll(minRef, "m")}
      >
        <div className="absolute top-[80px] left-0 w-full h-10 bg-blue-100/30 rounded"></div>
        {minutes.map((m) => (
          <div
            key={m}
            className={`h-10 flex items-center justify-center text-lg ${
              m === minute ? "font-bold text-blue-600" : "text-gray-600"
            }`}
          >
            {String(m).padStart(2, "0")}
          </div>
        ))}
      </div>
    </div>
  );
}
