"use client";

import { Board, BoardInfo } from "@/src/types/board";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/src/components/ui/dropdown-menu";
import { Button } from "@/src/components/ui/button";
import {
  Filter,
  BarChart3,
  Plus,
  Check,
  LayoutGrid,
  Search,
  Settings,
} from "lucide-react";

interface BoardHeaderProps {
  selectedProjectTitle?: string | null;
  boards: BoardInfo[];
  selectedBoard: Board | null;
  onBoardChange: (id: number) => void;
  onCreateBoard?: () => void;
}

export default function BoardHeader({
  selectedProjectTitle,
  boards,
  selectedBoard,
  onBoardChange,
  onCreateBoard,
}: BoardHeaderProps) {
  return (
    <header className="flex items-center justify-between px-6 py-4 z-20 relative border-b border-gray-200/50 dark:border-gray-800/50 bg-white/50 dark:bg-gray-900/50 backdrop-blur-md">
      <div className="flex items-center gap-6">
        {/* Project & Board Selectors */}
        <div className="flex items-center gap-3">
          {/* Project title */}
          {typeof selectedProjectTitle === "string" ? (
            <div className="hidden sm:flex items-center gap-2 text-slate-400 text-sm">
              <span className="hover:text-slate-600 cursor-pointer">
                {selectedProjectTitle}
              </span>
              <span className="text-[10px]">‹</span>
            </div>
          ) : null}

          {/* Board dropdown (commented out per request) */}

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div className="relative group cursor-pointer">
                <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors">
                  <LayoutGrid className="text-purple-600 w-4 h-4" />
                  <span className="font-bold text-slate-700">
                    {selectedBoard ? selectedBoard.name : "انتخاب برد"}
                  </span>
                  <i className="fa-solid fa-caret-down text-slate-400" />
                </div>
              </div>
            </DropdownMenuTrigger>

            <DropdownMenuContent
              align="start"
              sideOffset={6}
              className="w-64 rounded-xl"
            >
              <div className="px-3 py-2 text-xs font-bold text-slate-400 uppercase">
                بردهای موجود
              </div>
              {boards.map((b) => (
                <DropdownMenuItem
                  key={b.id}
                  onClick={() => onBoardChange(b.id)}
                  className={`flex items-center justify-between px-3 py-2 rounded-lg ${
                    selectedBoard?.id === b.id
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <span>{b.name}</span>
                  {selectedBoard?.id === b.id ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : null}
                </DropdownMenuItem>
              ))}
              <div className="h-px bg-slate-100 my-1" />
              <DropdownMenuItem
                onClick={() => onCreateBoard?.()}
                className="flex items-center gap-2 px-3 py-2 text-purple-600 hover:bg-purple-50 rounded-lg text-sm font-medium"
              >
                <Plus className="w-4 h-4" />
                ایجاد برد جدید
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Non-interactive board label (replacement) */}
          {/* <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-lg">
            <LayoutGrid className="text-purple-600 w-4 h-4" />
            <span className="font-bold text-slate-700">
              {selectedBoard ? selectedBoard.name : "انتخاب برد"}
            </span>
          </div> */}
        </div>

        {/* Board Title & Status */}
        {selectedBoard && (
          <div className="flex items-center gap-4 pr-4 border-r border-gray-200 dark:border-gray-700">
            <div>
              <h1 className="text-xl font-black text-gray-800 dark:text-white tracking-tight">
                {selectedBoard.name}
              </h1>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {selectedBoard.columnsCount} ستون
                </span>
                <span className="text-gray-300 dark:text-gray-600">•</span>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {selectedBoard.typeTitle}
                </span>
              </div>
            </div>

            <span className="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 text-xs font-bold border border-emerald-100 dark:border-emerald-800">
              فعال
            </span>
          </div>
        )}

        {/* Team Avatars */}
        {selectedBoard && (
          <div className="flex items-center pr-4 border-r border-gray-200 dark:border-gray-700">
            <div className="flex -space-x-2 hover:space-x-1 transition-all duration-300">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full bg-linear-to-br from-indigo-400 to-purple-500 border-2 border-white dark:border-gray-900 shadow-sm cursor-pointer hover:scale-110 transition-transform flex items-center justify-center"
                >
                  <span className="text-[10px] font-bold text-white">
                    {String.fromCharCode(64 + i)}
                  </span>
                </div>
              ))}
              <div className="w-8 h-8 rounded-full border-2 border-white dark:border-gray-900 bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-xs font-bold text-gray-500 dark:text-gray-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-pointer">
                +4
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        {/* Search */}
        <div className="hidden lg:flex items-center gap-2 bg-gray-100/80 dark:bg-gray-800/80 rounded-xl px-3 py-2 min-w-[200px] border border-transparent focus-within:border-indigo-300 dark:focus-within:border-indigo-600 focus-within:bg-white dark:focus-within:bg-gray-800 transition-all">
          <Search className="w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="جستجوی تسک..."
            className="bg-transparent border-none outline-none text-sm text-gray-600 dark:text-gray-300 placeholder-gray-400 w-full"
          />
        </div>

        <Button
          variant="ghost"
          className="h-9 px-3 bg-white/60 dark:bg-gray-800/60 backdrop-blur-md text-gray-600 dark:text-gray-300 rounded-xl border border-gray-200/50 dark:border-gray-700/50 hover:bg-white dark:hover:bg-gray-800 hover:text-indigo-600 dark:hover:text-indigo-400"
        >
          <Filter className="w-4 h-4 ml-2" />
          فیلتر
        </Button>

        <Button
          variant="ghost"
          className="h-9 px-3 bg-white/60 dark:bg-gray-800/60 backdrop-blur-md text-gray-600 dark:text-gray-300 rounded-xl border border-gray-200/50 dark:border-gray-700/50 hover:bg-white dark:hover:bg-gray-800 hover:text-purple-600 dark:hover:text-purple-400"
        >
          <BarChart3 className="w-4 h-4 ml-2" />
          گزارش
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="h-9 w-9 bg-white/60 dark:bg-gray-800/60 backdrop-blur-md text-gray-600 dark:text-gray-300 rounded-xl border border-gray-200/50 dark:border-gray-700/50 hover:bg-white dark:hover:bg-gray-800"
        >
          <Settings className="w-4 h-4" />
        </Button>

        <Button className="h-9 px-4 bg-linear-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-xl font-bold shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all">
          <Plus className="w-4 h-4 ml-2" />
          تسک جدید
        </Button>
      </div>
    </header>
  );
}
