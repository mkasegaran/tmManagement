"use client";

import { useState, useEffect } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/src/components/ui/popover";
import { Button } from "@/src/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/components/ui/select";
import momentImport from "moment-jalaali";
const moment = momentImport as typeof import("moment-jalaali");

moment.loadPersian({ dialect: "persian-modern", usePersianDigits: false });

interface PersianDateTimePickerProps {
  label?: string;
  value?: string; // YYYY-MM-DD
  onChange: (date: string) => void;
  error?: string;
}

export default function PersianDateTimePicker({
  label,
  value,
  onChange,
  error,
}: PersianDateTimePickerProps) {
  const [show, setShow] = useState(false);
  const [date, setDate] = useState(
    value ? moment(value, "YYYY-MM-DD") : moment()
  );

  useEffect(() => {
    if (value) setDate(moment(value, "YYYY-MM-DD"));
  }, [value]);

  const handleSelect = (day: number, month: number, year: number) => {
    const newDate = moment(`${year}/${month}/${day}`, "jYYYY/jM/jD");
    setDate(newDate);
    onChange(newDate.format("YYYY-MM-DD"));
    setShow(false);
  };

  const years = Array.from({ length: 150 }, (_, i) => 1300 + i);

  const months = [
    "فروردین",
    "اردیبهشت",
    "خرداد",
    "تیر",
    "مرداد",
    "شهریور",
    "مهر",
    "آبان",
    "آذر",
    "دی",
    "بهمن",
    "اسفند",
  ];

  const daysOfWeek = ["ش", "ی", "د", "س", "چ", "پ", "ج"];

  const getDaysInMonth = (year: number, month: number) => {
    return moment.jDaysInMonth(year, month - 1);
  };

  const getFirstDayOfMonth = (year: number, month: number) => {
    return moment(`${year}/${month}/1`, "jYYYY/jM/jD").day(); // 0=Sunday (در jalaali: ش)
  };

  const selectedYear = date.jYear();
  const selectedMonth = date.jMonth() + 1;
  const selectedDay = date.jDate();

  const daysInMonth = getDaysInMonth(selectedYear, selectedMonth);
  const firstDay = getFirstDayOfMonth(selectedYear, selectedMonth);

  const blanks = Array.from({ length: firstDay }, (_, i) => i);

  return (
    <div>
      {label && <div className="mb-1 text-sm">{label}</div>}
      <Popover open={show} onOpenChange={setShow}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className={`w-full text-left ${error ? "border-red-500" : ""}`}
          >
            {value ? date.format("jYYYY/jMM/jDD") : "انتخاب تاریخ..."}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-4">
          {/* سال و ماه با Select */}
          <div className="flex gap-2 mb-2">
            <Select
              value={selectedYear.toString()}
              onValueChange={(v) => setDate(date.clone().jYear(parseInt(v)))}
            >
              <SelectTrigger className="w-24">
                <SelectValue placeholder="سال" />
              </SelectTrigger>
              <SelectContent>
                {years.map((y) => (
                  <SelectItem key={y} value={y.toString()}>
                    {y}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={selectedMonth.toString()}
              onValueChange={(v) =>
                setDate(date.clone().jMonth(parseInt(v) - 1))
              }
            >
              <SelectTrigger className="w-28">
                <SelectValue placeholder="ماه" />
              </SelectTrigger>
              <SelectContent>
                {months.map((m, i) => (
                  <SelectItem key={i} value={(i + 1).toString()}>
                    {m}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* روزهای هفته */}
          <div className="grid grid-cols-7 text-center mb-1 font-bold">
            {daysOfWeek.map((d) => (
              <div key={d}>{d}</div>
            ))}
          </div>

          {/* روزهای ماه */}
          <div className="grid grid-cols-7 gap-1">
            {blanks.map((_, i) => (
              <div key={`b-${i}`} />
            ))}
            {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => (
              <button
                key={day}
                onClick={() => handleSelect(day, selectedMonth, selectedYear)}
                className={`p-1 rounded ${
                  day === selectedDay
                    ? "bg-blue-500 text-white"
                    : "hover:bg-gray-200"
                }`}
              >
                {day}
              </button>
            ))}
          </div>
        </PopoverContent>
      </Popover>
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
}
