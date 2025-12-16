"use client";
import { SidebarTrigger } from "@/src/components/ui/sidebar";
import { Bell, Search, Settings } from "lucide-react";
import LangSwitcher from "../LangSwitcher";
import { Button } from "../ui/button";
import { ThemeToggle } from "../ui/ThemeToggle";

export default function TopNav() {
  return (
    <header className="h-16 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 flex items-center justify-between px-6 sticky top-0 z-10 left-0 right-0">
      {/* Left Side */}
      <div className="flex items-center gap-4">
        <SidebarTrigger className="w-9 h-9 rounded-xl bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400 transition-colors" />

        {/* Search Bar */}
        <div className="hidden md:flex items-center gap-2 bg-gray-50 dark:bg-gray-800 rounded-xl px-4 py-2 min-w-[280px] border border-gray-100 dark:border-gray-700 focus-within:border-indigo-300 dark:focus-within:border-indigo-600 focus-within:ring-2 focus-within:ring-indigo-100 dark:focus-within:ring-indigo-900/50 transition-all">
          <Search className="w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="جستجو..."
            className="bg-transparent border-none outline-none text-sm text-gray-600 dark:text-gray-300 placeholder-gray-400 dark:placeholder-gray-500 w-full"
          />
          <kbd className="hidden lg:inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-medium text-gray-400 bg-white dark:bg-gray-700 rounded border border-gray-200 dark:border-gray-600">
            ⌘K
          </kbd>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-2">
        {/* Language Switcher */}
        <LangSwitcher />

        {/* Theme Toggle */}
        <ThemeToggle />

        {/* Notifications */}
        <Button
          variant="ghost"
          size="icon"
          className="relative w-9 h-9 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
        </Button>

        {/* Settings */}
        <Button
          variant="ghost"
          size="icon"
          className="w-9 h-9 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400"
        >
          <Settings className="w-5 h-5" />
        </Button>

        {/* Divider */}
        <div className="w-px h-8 bg-gray-200 dark:bg-gray-700 mx-2" />

        {/* User Profile */}
        <button className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <span className="text-sm font-bold text-white">م</span>
          </div>
          <div className="hidden lg:flex flex-col items-start">
            <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">
              محمد کاربر
            </span>
            <span className="text-[10px] text-gray-400 dark:text-gray-500">
              مدیر سیستم
            </span>
          </div>
        </button>
      </div>
    </header>
  );
}
