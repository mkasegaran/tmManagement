"use client";

import {
  Sprint,
  SprintState,
  getSprintStateLabel,
  getSprintDurationLabel,
} from "@/src/types/sprint";
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
  TableHead,
  TableHeader,
} from "@/src/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/src/components/ui/dropdown-menu";
import { Button } from "../ui/button";
import DeleteConfirm from "../ui/DeleteConfirm";
import { Badge } from "../ui/badge";
import { formatJalali } from "@/src/utils/dateJalali";
import {
  Eye,
  Pencil,
  Trash2,
  MoreVertical,
  Play,
  CheckCircle,
  XCircle,
  Target,
  Calendar,
  Zap,
} from "lucide-react";

interface SprintTableProps {
  sprints?: Sprint[];
  onEdit: (sprint: Sprint) => void;
  onDelete: (id: number) => void;
  onView: (sprint: Sprint) => void;
  onStart: (sprint: Sprint) => void;
  onComplete: (sprint: Sprint) => void;
  onCancel: (sprint: Sprint) => void;
  onChangeGoal: (sprint: Sprint) => void;
}

// Get badge variant based on state
const getStateVariant = (state?: SprintState) => {
  switch (state) {
    case 1: // Planning
      return "secondary";
    case 2: // In Progress
      return "default";
    case 3: // Completed
      return "outline";
    case 4: // Canceled
      return "destructive";
    default:
      return "outline";
  }
};

export default function SprintTable({
  sprints = [],
  onEdit,
  onDelete,
  onView,
  onStart,
  onComplete,
  onCancel,
  onChangeGoal,
}: SprintTableProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden">
      <div className="overflow-x-auto custom-scrollbar">
        <Table className="w-full text-center border-collapse min-w-[900px]">
          <TableHeader>
            <TableRow className="bg-gray-50/80 dark:bg-gray-900/50 border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50/80 dark:hover:bg-gray-900/50">
              <TableHead className="px-6 py-5 text-center font-medium text-xs uppercase tracking-wider text-gray-400 dark:text-gray-500">
                اسپرینت
              </TableHead>
              <TableHead className="px-6 py-5 text-center font-medium text-xs uppercase tracking-wider text-gray-400 dark:text-gray-500">
                پروژه
              </TableHead>
              <TableHead className="px-6 py-5 text-center font-medium text-xs uppercase tracking-wider text-gray-400 dark:text-gray-500">
                مدیر
              </TableHead>
              <TableHead className="px-6 py-5 text-center font-medium text-xs uppercase tracking-wider text-gray-400 dark:text-gray-500">
                مدت / وضعیت
              </TableHead>
              <TableHead className="px-6 py-5 text-center font-medium text-xs uppercase tracking-wider text-gray-400 dark:text-gray-500">
                بازه زمانی
              </TableHead>
              <TableHead className="px-6 py-5 text-center font-medium text-xs uppercase tracking-wider text-gray-400 dark:text-gray-500">
                عملیات
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody className="divide-y divide-gray-50 dark:divide-gray-700/50">
            {sprints.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="text-center py-12 text-gray-400 dark:text-gray-500"
                >
                  <div className="flex flex-col items-center gap-2">
                    <Zap className="w-12 h-12 opacity-30" />
                    <span>هیچ اسپرینتی یافت نشد</span>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              sprints.map((s: Sprint) => (
                <TableRow
                  key={s.id}
                  className="group hover:bg-indigo-50/30 dark:hover:bg-indigo-900/10 transition-colors duration-200"
                >
                  <TableCell className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center text-orange-600 dark:text-orange-400 shrink-0">
                        <Zap className="w-5 h-5" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-gray-800 dark:text-gray-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                          {s.title}
                        </span>
                        <span className="text-[10px] text-gray-400 dark:text-gray-500 mt-0.5">
                          اسپرینت #{s.sprintNumber || s.id}
                        </span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="px-6 py-4 text-center">
                    <span className="px-2.5 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-[11px] font-bold border border-gray-200 dark:border-gray-600">
                      {s.projectName || "-"}
                    </span>
                  </TableCell>
                  <TableCell className="px-6 py-4 text-center">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {s.sprintManagerUserFullName ||
                        s.sprintManagerUserName ||
                        "-"}
                    </span>
                  </TableCell>
                  <TableCell className="px-6 py-4 text-center">
                    <div className="inline-flex flex-col items-center gap-1.5">
                      <Badge variant="secondary" className="text-[10px]">
                        {s.sprintDurationWeeksTitle ||
                          getSprintDurationLabel(s.sprintDurationWeeks)}
                      </Badge>
                      <Badge
                        variant={getStateVariant(s.state)}
                        className="text-[10px]"
                      >
                        {s.stateTitle || getSprintStateLabel(s.state)}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell className="px-6 py-4 text-center">
                    <div className="inline-flex flex-col items-center">
                      <span className="text-sm font-bold text-gray-700 dark:text-gray-300">
                        {formatJalali(s.startDate)}
                      </span>
                      <span className="text-[10px] text-gray-400 dark:text-gray-500">
                        تا {formatJalali(s.endDate)}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="px-6 py-4 text-center">
                    <div className="flex gap-1 justify-center">
                      {/* View Button */}
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onView(s)}
                        className="text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors p-2 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg"
                      >
                        <Eye className="w-5 h-5" />
                      </Button>

                      {/* Edit Button */}
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onEdit(s)}
                        className="text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors p-2 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-lg"
                      >
                        <Pencil className="w-5 h-5" />
                      </Button>

                      {/* Delete Button */}
                      <DeleteConfirm
                        onConfirm={() => onDelete(s.id)}
                        title="حذف اسپرینت؟"
                        description={`آیا از حذف "${s.title}" اطمینان دارید؟`}
                      >
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors p-2 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg"
                        >
                          <Trash2 className="w-5 h-5" />
                        </Button>
                      </DeleteConfirm>

                      {/* Sprint Actions Dropdown */}
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors p-2 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-lg"
                          >
                            <MoreVertical className="w-5 h-5" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent
                          align="end"
                          sideOffset={5}
                          className="w-48 rounded-xl"
                          dir="rtl"
                        >
                          <DropdownMenuItem
                            onClick={() => onStart(s)}
                            disabled={s.state !== 1}
                            className="gap-2 cursor-pointer rounded-lg flex flex-row-reverse justify-between"
                          >
                            <Play className="h-4 w-4 text-green-600" />
                            <span>شروع اسپرینت</span>
                          </DropdownMenuItem>

                          <DropdownMenuItem
                            onClick={() => onComplete(s)}
                            disabled={s.state !== 2}
                            className="gap-2 cursor-pointer rounded-lg flex flex-row-reverse justify-between"
                          >
                            <CheckCircle className="h-4 w-4 text-blue-600" />
                            <span>تکمیل اسپرینت</span>
                          </DropdownMenuItem>

                          <DropdownMenuSeparator />

                          <DropdownMenuItem
                            onClick={() => onChangeGoal(s)}
                            className="gap-2 cursor-pointer rounded-lg flex flex-row-reverse justify-between"
                          >
                            <Target className="h-4 w-4 text-purple-600" />
                            <span>تغییر هدف</span>
                          </DropdownMenuItem>

                          <DropdownMenuSeparator />

                          <DropdownMenuItem
                            onClick={() => onCancel(s)}
                            disabled={s.state === 3 || s.state === 4}
                            className="gap-2 cursor-pointer rounded-lg flex flex-row-reverse justify-between"
                          >
                            <XCircle className="h-4 w-4 text-red-600" />
                            <span>لغو اسپرینت</span>
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
