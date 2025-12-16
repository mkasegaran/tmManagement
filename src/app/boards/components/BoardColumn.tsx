"use client";

import { BoardColumn as BoardColumnType } from "@/src/types/board";
import { cn } from "@/src/lib/utils";
import {
  MoreHorizontal,
  Plus,
  AlertCircle,
  CheckCircle,
  Clock,
  Sparkles,
  GripVertical,
} from "lucide-react";
import { Button } from "@/src/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/src/components/ui/dropdown-menu";

// Temporary mock task data until Task API is integrated
interface MockTask {
  id: number;
  title: string;
  priority: "high" | "medium" | "low";
  type: "standard" | "ai" | "blocked" | "done";
  assignees: string[];
  comments: number;
  dueDate?: string;
  progress?: number;
}

interface BoardColumnProps {
  column: BoardColumnType;
  onEdit: (column: BoardColumnType) => void;
  onDelete: (columnId: number) => void;
}

// Column color mapping based on MappedState
const columnStyles: Record<
  number,
  {
    bg: string;
    border: string;
    dot: string;
    badge: string;
    gradient: string;
  }
> = {
  1: {
    // Todo
    bg: "bg-slate-50 dark:bg-slate-900/30",
    border: "border-slate-200/60 dark:border-slate-700/40",
    dot: "bg-slate-400",
    badge: "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400",
    gradient: "from-slate-500/10 to-transparent",
  },
  2: {
    // InProgress
    bg: "bg-indigo-50/50 dark:bg-indigo-900/20",
    border: "border-indigo-200/60 dark:border-indigo-700/40",
    dot: "bg-indigo-500",
    badge:
      "bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400",
    gradient: "from-indigo-500/10 to-transparent",
  },
  3: {
    // Done
    bg: "bg-emerald-50/50 dark:bg-emerald-900/20",
    border: "border-emerald-200/60 dark:border-emerald-700/40",
    dot: "bg-emerald-500",
    badge:
      "bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400",
    gradient: "from-emerald-500/10 to-transparent",
  },
};

// Mock tasks - will be replaced with real data
const mockTasks: Record<number, MockTask[]> = {
  1: [
    {
      id: 1,
      title: "طراحی صفحه داشبورد",
      priority: "high",
      type: "standard",
      assignees: ["A", "B"],
      comments: 5,
      dueDate: "2 روز دیگر",
    },
    {
      id: 2,
      title: "پیاده‌سازی API احراز هویت",
      priority: "medium",
      type: "ai",
      assignees: ["C"],
      comments: 3,
    },
  ],
  2: [
    {
      id: 3,
      title: "اتصال به پایگاه داده",
      priority: "high",
      type: "blocked",
      assignees: ["A"],
      comments: 8,
      progress: 60,
    },
    {
      id: 4,
      title: "تست واحد برای سرویس‌ها",
      priority: "low",
      type: "standard",
      assignees: ["B", "D"],
      comments: 2,
      progress: 30,
    },
  ],
  3: [
    {
      id: 5,
      title: "راه‌اندازی CI/CD",
      priority: "medium",
      type: "done",
      assignees: ["C", "A"],
      comments: 12,
    },
  ],
};

function TaskCard({ task }: { task: MockTask }) {
  const typeStyles = {
    standard: {
      card: "bg-white dark:bg-gray-800 border-gray-200/60 dark:border-gray-700/40 hover:border-gray-300 dark:hover:border-gray-600",
      icon: null,
    },
    ai: {
      card: "bg-gradient-to-br from-violet-50 to-indigo-50 dark:from-violet-900/20 dark:to-indigo-900/20 border-violet-200/60 dark:border-violet-700/40",
      icon: <Sparkles className="w-3.5 h-3.5 text-violet-500" />,
    },
    blocked: {
      card: "bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 border-red-200/60 dark:border-red-700/40",
      icon: <AlertCircle className="w-3.5 h-3.5 text-red-500" />,
    },
    done: {
      card: "bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 border-emerald-200/60 dark:border-emerald-700/40",
      icon: <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />,
    },
  };

  const priorityStyles = {
    high: "bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400",
    medium:
      "bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400",
    low: "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400",
  };

  const priorityLabels = {
    high: "بالا",
    medium: "متوسط",
    low: "پایین",
  };

  const style = typeStyles[task.type];

  return (
    <div
      className={cn(
        "group p-4 rounded-xl border backdrop-blur-sm transition-all duration-300 cursor-pointer",
        "hover:shadow-lg hover:shadow-gray-200/50 dark:hover:shadow-gray-900/50 hover:-translate-y-0.5",
        style.card
      )}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          {style.icon}
          <span
            className={cn(
              "px-2 py-0.5 rounded-full text-[10px] font-bold",
              priorityStyles[task.priority]
            )}
          >
            {priorityLabels[task.priority]}
          </span>
        </div>
        <GripVertical className="w-4 h-4 text-gray-300 dark:text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity cursor-grab" />
      </div>

      {/* Title */}
      <h4 className="text-sm font-bold text-gray-800 dark:text-gray-100 mb-3 leading-relaxed">
        {task.title}
      </h4>

      {/* Progress (if exists) */}
      {task.progress !== undefined && (
        <div className="mb-3">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] text-gray-500 dark:text-gray-400">
              پیشرفت
            </span>
            <span className="text-[10px] font-bold text-gray-600 dark:text-gray-300">
              {task.progress}%
            </span>
          </div>
          <div className="h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-500"
              style={{ width: `${task.progress}%` }}
            />
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between">
        {/* Assignees */}
        <div className="flex -space-x-1.5">
          {task.assignees.slice(0, 3).map((assignee, i) => (
            <div
              key={i}
              className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 border-2 border-white dark:border-gray-800 flex items-center justify-center"
            >
              <span className="text-[8px] font-bold text-white">
                {assignee}
              </span>
            </div>
          ))}
        </div>

        {/* Meta */}
        <div className="flex items-center gap-2 text-gray-400 dark:text-gray-500">
          {task.dueDate && (
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              <span className="text-[10px]">{task.dueDate}</span>
            </div>
          )}
          <div className="flex items-center gap-1">
            <svg
              className="w-3 h-3"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
            <span className="text-[10px]">{task.comments}</span>
          </div>
        </div>
      </div>

      {/* AI Badge (for ai type) */}
      {task.type === "ai" && (
        <div className="mt-3 pt-3 border-t border-violet-200/50 dark:border-violet-700/30">
          <div className="flex items-center gap-1.5 text-[10px] text-violet-600 dark:text-violet-400">
            <Sparkles className="w-3 h-3" />
            <span className="font-medium">پیشنهاد هوش مصنوعی</span>
          </div>
        </div>
      )}

      {/* Blocked Badge */}
      {task.type === "blocked" && (
        <div className="mt-3 pt-3 border-t border-red-200/50 dark:border-red-700/30">
          <div className="flex items-center gap-1.5 text-[10px] text-red-600 dark:text-red-400">
            <AlertCircle className="w-3 h-3" />
            <span className="font-medium">مسدود شده - نیاز به بررسی</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default function BoardColumn({
  column,
  onEdit,
  onDelete,
}: BoardColumnProps) {
  const style = columnStyles[column.mappedState] || columnStyles[1];
  const tasks = mockTasks[column.mappedState] || [];

  return (
    <div
      className={cn(
        "flex flex-col w-80 shrink-0 rounded-2xl border backdrop-blur-md",
        style.bg,
        style.border
      )}
    >
      {/* Header Gradient */}
      <div
        className={cn(
          "h-1 rounded-t-2xl bg-gradient-to-r",
          column.mappedState === 1 && "from-slate-400 to-slate-300",
          column.mappedState === 2 && "from-indigo-500 to-purple-500",
          column.mappedState === 3 && "from-emerald-500 to-teal-500"
        )}
      />

      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200/30 dark:border-gray-700/30">
        <div className="flex items-center gap-3">
          <div className={cn("w-2.5 h-2.5 rounded-full", style.dot)} />
          <h3 className="font-bold text-gray-800 dark:text-white text-sm">
            {column.name}
          </h3>
          <span
            className={cn(
              "px-2 py-0.5 rounded-full text-[10px] font-bold",
              style.badge
            )}
          >
            {tasks.length}
          </span>
        </div>

        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 rounded-lg hover:bg-gray-200/50 dark:hover:bg-gray-700/50"
          >
            <Plus className="w-4 h-4 text-gray-500 dark:text-gray-400" />
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 rounded-lg hover:bg-gray-200/50 dark:hover:bg-gray-700/50"
              >
                <MoreHorizontal className="w-4 h-4 text-gray-500 dark:text-gray-400" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onEdit(column)}>
                ویرایش ستون
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => onDelete(column.id)}
                className="text-red-600 dark:text-red-400"
              >
                حذف ستون
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Cards */}
      <div className="flex-1 p-3 space-y-3 overflow-y-auto max-h-[calc(100vh-280px)] custom-scrollbar">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}

        {/* Add Card Button */}
        <button className="w-full p-3 rounded-xl border-2 border-dashed border-gray-200 dark:border-gray-700 text-gray-400 dark:text-gray-500 hover:border-indigo-300 dark:hover:border-indigo-600 hover:text-indigo-500 dark:hover:text-indigo-400 hover:bg-indigo-50/50 dark:hover:bg-indigo-900/20 transition-all text-sm font-medium flex items-center justify-center gap-2">
          <Plus className="w-4 h-4" />
          افزودن تسک
        </button>
      </div>
    </div>
  );
}
