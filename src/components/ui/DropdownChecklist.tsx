"use client";

import { useState } from "react";
import { Check, ChevronsUpDown, X } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/src/components/ui/popover";
import {
  Command,
  CommandInput,
  CommandEmpty,
  CommandGroup,
  CommandItem,
} from "@/src/components/ui/command";
import { Badge } from "@/src/components/ui/badge";
import { Checkbox } from "@/src/components/ui/checkbox";

interface Option {
  label: string;
  value: string | number;
}

interface MultiSelectProps {
  options: Option[];
  value: (string | number)[];
  onChange: (value: (string | number)[]) => void;
  placeholder?: string;
}

export default function MultiSelect({
  options,
  value,
  onChange,
  placeholder = "Select items...",
}: MultiSelectProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const toggle = (v: string | number) => {
    if (value.includes(v)) {
      onChange(value.filter((i) => i !== v));
    } else {
      onChange([...value, v]);
    }
  };

  const filtered = options.filter((o) =>
    o.label.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Popover open={open} onOpenChange={setOpen}>
      {/* wrapper اصلی که شبیه input است */}
      <div
        className="
          w-full min-h-10 p-2 border rounded-md
          flex flex-wrap items-center gap-1 cursor-pointer
        "
        onClick={() => setOpen(true)} // ← روی کل باکس باز می‌شود
      >
        {value.length === 0 && (
          <span className="text-gray-400">{placeholder}</span>
        )}

        {value.map((v) => {
          const item = options.find((o) => o.value === v);
          return (
            <Badge
              key={v}
              variant="secondary"
              className="flex items-center gap-1 pointer-events-auto"
            >
              {item?.label}
              <div>
                <X
                  className="w-3 h-3 cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation(); // جلوگیری از باز شدن popover
                    toggle(v);
                  }}
                />
              </div>
            </Badge>
          );
        })}

        {/* فقط فلش PopoverTrigger است */}
        <PopoverTrigger asChild>
          <span className="ml-auto">
            <ChevronsUpDown className="h-4 w-4 opacity-50" />
          </span>
        </PopoverTrigger>
      </div>

      <PopoverContent className="w-full p-0 mt-2">
        <Command>
          <CommandInput
            placeholder="Search..."
            value={search}
            onValueChange={setSearch}
          />
          <CommandEmpty>No results.</CommandEmpty>

          <CommandGroup>
            {filtered.map((opt) => (
              <CommandItem
                key={opt.value}
                value={opt.label}
                onSelect={() => toggle(opt.value)}
              >
                <Checkbox
                  checked={value.includes(opt.value)}
                  className="mr-2 pointer-events-none"
                />
                {opt.label}
                {value.includes(opt.value) && (
                  <Check className="ml-auto h-4 w-4" />
                )}
              </CommandItem>
            ))}
          </CommandGroup>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
