"use client";

import { useLang } from "../providers/LanguageProvider";
import Flag from "react-world-flags";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "../components/ui/dropdown-menu";
import { Button } from "../components/ui/button";

export default function LangSwitcher() {
  const { lang, setLang } = useLang();

  const langs = [
    { code: "fa", label: "فارسی", country: "IR" },
    { code: "en", label: "English", country: "GB" },
  ] as const;

  const active = langs.find((l) => l.code === lang);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className="flex items-center gap-2  outline-none focus:outline-none"
        >
          {active && (
            <Flag code={active.country} style={{ width: 20, height: 14 }} />
          )}
          <span>{active?.label}</span>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="min-w-[140px]">
        {langs.map((item) => (
          <DropdownMenuItem
            key={item.code}
            onClick={() => setLang(item.code)}
            className={`flex items-center gap-2 ${
              lang === item.code ? "font-bold" : ""
            }`}
          >
            <Flag code={item.country} style={{ width: 20, height: 14 }} />
            <span>{item.label}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
