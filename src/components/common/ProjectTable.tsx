"use client";

import {
  Project,
  PriorityLevel,
  ProjectStatus,
  getPriorityLabel,
  getStatusLabel,
} from "@/src/types/project";
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
  TableHead,
  TableHeader,
} from "@/src/components/ui/table";
import {
  Trash2,
  Eye,
  Edit,
  MoreVertical,
  Pause,
  CheckCircle,
  Calendar,
  Archive,
  XCircle,
  PlayCircle,
  Users,
  Award,
  RotateCcw,
  LayoutGrid,
} from "lucide-react";
import { Button } from "../ui/button";
import DeleteConfirm from "../ui/DeleteConfirm";
import { Badge } from "../ui/badge";
import { formatJalali } from "@/src/utils/dateJalali";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/src/components/ui/dropdown-menu";

interface ProjectTableProps {
  projects: Project[];
  onEdit: (project: Project) => void;
  onDelete: (id: number) => void;
  onView: (project: Project) => void;
  onManageMembers: (project: Project) => void;
  onManageSkills: (project: Project) => void;
  onStartProject: (id: number) => void;
  onSuspendProject: (id: number) => void;
  onResumeProject: (id: number) => void;
  onFinishProject: (id: number) => void;
  onCancelProject: (id: number) => void;
  onArchiveProject: (id: number) => void;
  onChangeDates: (project: Project) => void;
}

const getPriorityVariant = (priority: PriorityLevel) => {
  switch (priority) {
    case 1:
      return "secondary";
    case 2:
      return "default";
    case 3:
    case 4:
    case 5:
      return "destructive";
    default:
      return "outline";
  }
};

const getStatusVariant = (status: ProjectStatus) => {
  switch (status) {
    case 1:
      return "secondary";
    case 2:
      return "default";
    case 3:
      return "outline";
    case 4:
      return "default";
    case 5:
      return "destructive";
    default:
      return "outline";
  }
};

export default function ProjectTable({
  projects,
  onEdit,
  onDelete,
  onView,
  onManageMembers,
  onManageSkills,
  onStartProject,
  onSuspendProject,
  onResumeProject,
  onFinishProject,
  onCancelProject,
  onArchiveProject,
  onChangeDates,
}: ProjectTableProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden">
      <div className="overflow-x-auto custom-scrollbar">
        <Table className="w-full text-center border-collapse min-w-[1000px]">
          <TableHeader>
            <TableRow className="bg-gray-50/80 dark:bg-gray-900/50 border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50/80 dark:hover:bg-gray-900/50">
              <TableHead className="px-6 py-5 text-center font-medium text-xs uppercase tracking-wider text-gray-400 dark:text-gray-500">
                پروژه
              </TableHead>
              <TableHead className="px-6 py-5 text-center font-medium text-xs uppercase tracking-wider text-gray-400 dark:text-gray-500">
                کارفرما
              </TableHead>
              <TableHead className="px-6 py-5 text-center font-medium text-xs uppercase tracking-wider text-gray-400 dark:text-gray-500">
                اولویت / وضعیت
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
            {projects.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="text-center py-16 text-gray-500 dark:text-gray-400"
                >
                  <div className="flex flex-col items-center gap-3">
                    <Archive className="h-12 w-12 text-gray-300 dark:text-gray-600" />
                    <p className="text-sm font-medium">هیچ پروژه‌ای یافت نشد</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              projects.map((project) => (
                <TableRow
                  key={project.id}
                  className="group hover:bg-indigo-50/30 dark:hover:bg-indigo-900/10 transition-colors duration-200"
                >
                  <TableCell className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                        <Archive className="w-5 h-5" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-gray-800 dark:text-gray-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                          {project.title}
                        </span>
                        <span className="text-[10px] text-gray-400 dark:text-gray-500 mt-0.5">
                          کد: {project.code}
                        </span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="px-6 py-4 text-center">
                    <span className="px-2.5 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-[11px] font-bold border border-gray-200 dark:border-gray-600">
                      {project.employer || "-"}
                    </span>
                  </TableCell>
                  <TableCell className="px-6 py-4 text-center">
                    <div className="inline-flex flex-col items-center gap-1.5">
                      <Badge
                        variant={getPriorityVariant(project.priorityLevel)}
                        className="rounded-lg text-[10px]"
                      >
                        {getPriorityLabel(project.priorityLevel)}
                      </Badge>
                      <Badge
                        variant={getStatusVariant(project.status)}
                        className="rounded-lg text-[10px]"
                      >
                        {getStatusLabel(project.status)}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell className="px-6 py-4 text-center">
                    <div className="inline-flex flex-col items-center">
                      <span className="text-sm font-bold text-gray-700 dark:text-gray-300">
                        {formatJalali(project.startDate)}
                      </span>
                      <span className="text-[10px] text-gray-400 dark:text-gray-500">
                        تا {formatJalali(project.endDate)}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="px-6 py-4 text-center">
                    <div className="flex gap-1 justify-center">
                      {/* View Button */}
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onView(project)}
                        className="text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors p-2 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg"
                        title="مشاهده"
                      >
                        <Eye className="w-5 h-5" />
                      </Button>

                      {/* Edit Button */}
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onEdit(project)}
                        className="text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors p-2 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-lg"
                        title="ویرایش"
                      >
                        <Edit className="w-5 h-5" />
                      </Button>

                      {/* Members Button */}
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onManageMembers(project)}
                        className="text-gray-400 hover:text-green-600 dark:hover:text-green-400 transition-colors p-2 hover:bg-green-50 dark:hover:bg-green-900/30 rounded-lg"
                        title="مدیریت اعضا"
                      >
                        <Users className="w-5 h-5" />
                      </Button>

                      {/* Skills Button */}
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onManageSkills(project)}
                        className="text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors p-2 hover:bg-purple-50 dark:hover:bg-purple-900/30 rounded-lg"
                        title="مدیریت مهارت‌ها"
                      >
                        <Award className="w-5 h-5" />
                      </Button>

                      {/* Open Boards (new tab) */}
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => {
                          const url = `/boards?projectId=${
                            project.id
                          }&openCreate=1&boardName=${encodeURIComponent(
                            project.title
                          )}`;
                          window.open(url, "_blank");
                        }}
                        className="text-gray-400 hover:text-sky-600 transition-colors p-2 hover:bg-sky-50 rounded-lg"
                        title="باز کردن بورد"
                      >
                        <LayoutGrid className="w-5 h-5" />
                      </Button>

                      {/* More Actions Dropdown */}
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors p-2 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-lg"
                            title="عملیات بیشتر"
                          >
                            <MoreVertical className="w-5 h-5" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent
                          align="end"
                          sideOffset={5}
                          className="w-48 rounded-xl"
                        >
                          {/* شروع پروژه */}
                          <DropdownMenuItem
                            onClick={() => onStartProject(project.id)}
                            disabled={project.status !== 1}
                            className="gap-2 cursor-pointer rounded-lg flex flex-row-reverse justify-between"
                          >
                            <PlayCircle className="h-4 w-4 text-green-600" />
                            <span>شروع پروژه</span>
                          </DropdownMenuItem>

                          <DropdownMenuSeparator />

                          {/* تغییر تاریخ */}
                          <DropdownMenuItem
                            onClick={() => onChangeDates(project)}
                            className="gap-2 cursor-pointer rounded-lg flex flex-row-reverse justify-between"
                          >
                            <Calendar className="h-4 w-4 text-blue-600" />
                            <span>تغییر تاریخ</span>
                          </DropdownMenuItem>

                          <DropdownMenuSeparator />

                          {/* عملیات وضعیت پروژه */}
                          <DropdownMenuItem
                            onClick={() => onSuspendProject(project.id)}
                            disabled={project.status !== 2}
                            className="gap-2 cursor-pointer rounded-lg flex flex-row-reverse justify-between"
                          >
                            <Pause className="h-4 w-4 text-orange-600" />
                            <span>تعلیق پروژه</span>
                          </DropdownMenuItem>

                          <DropdownMenuItem
                            onClick={() => onResumeProject(project.id)}
                            disabled={project.status !== 3}
                            className="gap-2 cursor-pointer rounded-lg flex flex-row-reverse justify-between"
                          >
                            <RotateCcw className="h-4 w-4 text-blue-600" />
                            <span>از سرگیری پروژه</span>
                          </DropdownMenuItem>

                          <DropdownMenuItem
                            onClick={() => onFinishProject(project.id)}
                            disabled={project.status !== 2}
                            className="gap-2 cursor-pointer rounded-lg flex flex-row-reverse justify-between"
                          >
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <span>پایان پروژه</span>
                          </DropdownMenuItem>

                          <DropdownMenuSeparator />

                          {/* عملیات خطرناک */}
                          <DropdownMenuItem
                            onClick={() => onCancelProject(project.id)}
                            disabled={
                              !(project.status === 1 || project.status === 2)
                            }
                            className="gap-2 cursor-pointer rounded-lg flex flex-row-reverse justify-between"
                          >
                            <XCircle className="h-4 w-4 text-red-600" />
                            <span>لغو پروژه</span>
                          </DropdownMenuItem>

                          <DropdownMenuItem
                            onClick={() => onArchiveProject(project.id)}
                            disabled={project.isArchived}
                            className="gap-2 cursor-pointer rounded-lg flex flex-row-reverse justify-between"
                          >
                            <Archive className="h-4 w-4 text-gray-600" />
                            <span>آرشیو</span>
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>

                      {/* Delete Button */}
                      <DeleteConfirm
                        title="حذف پروژه"
                        description={`آیا از حذف پروژه "${project.title}" اطمینان دارید؟`}
                        onConfirm={() => onDelete(project.id)}
                        trigger={
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors p-2 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg"
                            title="حذف"
                          >
                            <Trash2 className="w-5 h-5" />
                          </Button>
                        }
                      />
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
