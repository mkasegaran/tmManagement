"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/src/components/ui/dialog";
import {
  Project,
  PriorityLevel,
  ProjectStatus,
  getPriorityLabel,
  getStatusLabel,
} from "@/src/types/project";
import { Badge } from "@/src/components/ui/badge";
import { formatJalali } from "@/src/utils/dateJalali";

interface ViewProjectProps {
  project: Project | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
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

function Field({
  label,
  value,
  className = "",
}: {
  label: string;
  value?: string | number | null;
  className?: string;
}) {
  return (
    <div className={`flex flex-col space-y-1 ${className}`}>
      <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
        {label}
      </span>
      <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">
        {value || "-"}
      </span>
    </div>
  );
}

export default function ViewProject({
  project,
  open,
  onOpenChange,
}: ViewProjectProps) {
  if (!project) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl rounded-2xl bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
        <DialogHeader className="border-b border-gray-200 dark:border-gray-700 pb-4">
          <DialogTitle className="text-lg font-bold text-gray-900 dark:text-gray-100">
            جزئیات پروژه
          </DialogTitle>
        </DialogHeader>

        <div className="py-6 px-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Field label="کد پروژه" value={project.code} />
            <Field label="عنوان پروژه" value={project.title} />
            <Field label="کارفرما" value={project.employer} />

            <div className="flex flex-col space-y-1">
              <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
                اولویت
              </span>
              <Badge
                variant={getPriorityVariant(project.priorityLevel)}
                className="w-fit rounded-lg"
              >
                {getPriorityLabel(project.priorityLevel)}
              </Badge>
            </div>

            <div className="flex flex-col space-y-1">
              <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
                وضعیت
              </span>
              <Badge
                variant={getStatusVariant(project.status)}
                className="w-fit rounded-lg"
              >
                {getStatusLabel(project.status)}
              </Badge>
            </div>

            <Field label="تاریخ شروع" value={formatJalali(project.startDate)} />
            <Field label="تاریخ پایان" value={formatJalali(project.endDate)} />

            <div className="flex flex-col space-y-1">
              <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
                آرشیو شده
              </span>
              <Badge
                variant={project.isArchived ? "destructive" : "secondary"}
                className="w-fit rounded-lg"
              >
                {project.isArchived ? "بله" : "خیر"}
              </Badge>
            </div>

            {project.description && (
              <div className="col-span-2 flex flex-col space-y-2">
                <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
                  توضیحات
                </span>
                <div className="p-4 bg-gray-50 dark:bg-gray-900/50 rounded-xl border border-gray-200 dark:border-gray-700">
                  <p className="text-sm text-gray-900 dark:text-gray-100 whitespace-pre-wrap leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
