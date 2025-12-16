"use client";

import { Board, BoardColumn as BoardColumnType } from "@/src/types/board";
import BoardColumn from "./BoardColumn";
import { Plus, Sparkles, TrendingUp, AlertTriangle } from "lucide-react";
import { Button } from "@/src/components/ui/button";

interface BoardViewProps {
  board: Board;
  columns: BoardColumnType[];
  onEditColumn: (column: BoardColumnType) => void;
  onDeleteColumn: (columnId: number) => void;
  onCreateColumn: () => void;
}

export default function BoardView({
  columns,
  onEditColumn,
  onDeleteColumn,
  onCreateColumn,
}: BoardViewProps) {
  // Sort columns by order
  const sortedColumns = [...columns].sort((a, b) => a.order - b.order);

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* AI Insights Bar */}
      <div className="px-6 py-3 bg-gradient-to-r from-violet-50/80 to-indigo-50/80 dark:from-violet-900/20 dark:to-indigo-900/20 border-b border-violet-200/30 dark:border-violet-700/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-violet-600 dark:text-violet-400">
              <div className="p-1.5 rounded-lg bg-violet-100 dark:bg-violet-900/50">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="text-sm font-bold">بینش‌های هوشمند</span>
            </div>

            <div className="h-4 w-px bg-violet-200 dark:bg-violet-700" />

            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>۸۵٪ پیشرفت این هفته</span>
              </div>
              <div className="flex items-center gap-1.5 text-amber-600 dark:text-amber-400">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>۲ تسک در خطر تأخیر</span>
              </div>
            </div>
          </div>

          <Button
            variant="ghost"
            size="sm"
            className="text-violet-600 dark:text-violet-400 hover:bg-violet-100 dark:hover:bg-violet-900/30 text-xs"
          >
            مشاهده همه
          </Button>
        </div>
      </div>

      {/* Board Content */}
      <div className="flex-1 overflow-x-auto p-6">
        <div className="flex gap-5 min-h-full">
          {/* Columns */}
          {sortedColumns.map((column) => (
            <BoardColumn
              key={column.id}
              column={column}
              onEdit={onEditColumn}
              onDelete={onDeleteColumn}
            />
          ))}

          {/* Add Column Button */}
          <button
            onClick={onCreateColumn}
            className="w-80 shrink-0 h-32 rounded-2xl border-2 border-dashed border-gray-200 dark:border-gray-700 bg-white/30 dark:bg-gray-800/30 backdrop-blur-sm hover:border-indigo-300 dark:hover:border-indigo-600 hover:bg-indigo-50/50 dark:hover:bg-indigo-900/20 transition-all group flex flex-col items-center justify-center gap-2"
          >
            <div className="w-12 h-12 rounded-xl bg-gray-100 dark:bg-gray-700 group-hover:bg-indigo-100 dark:group-hover:bg-indigo-900/50 transition-colors flex items-center justify-center">
              <Plus className="w-6 h-6 text-gray-400 dark:text-gray-500 group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-colors" />
            </div>
            <span className="text-sm font-medium text-gray-400 dark:text-gray-500 group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-colors">
              افزودن ستون جدید
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
