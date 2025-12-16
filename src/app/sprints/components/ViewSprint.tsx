"use client";

import { Sprint } from "@/src/types/sprint";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/src/components/ui/dialog";
import { Badge } from "@/src/components/ui/badge";
import { formatJalali } from "@/src/utils/dateJalali";
import {
  getSprintStateLabel,
  getSprintDurationLabel,
} from "@/src/types/sprint";

interface ViewSprintProps {
  sprint: Sprint | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function ViewSprint({
  sprint,
  open,
  onOpenChange,
}: ViewSprintProps) {
  if (!sprint) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl" dir="rtl">
        <DialogHeader>
          <DialogTitle>جزئیات اسپرینت</DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-4 py-4">
          <div>
            <span className="text-sm text-muted-foreground">
              شماره اسپرینت:
            </span>
            <p className="font-medium">{sprint.sprintNumber || sprint.id}</p>
          </div>

          <div>
            <span className="text-sm text-muted-foreground">عنوان:</span>
            <p className="font-medium">{sprint.title}</p>
          </div>

          <div>
            <span className="text-sm text-muted-foreground">پروژه:</span>
            <p className="font-medium">{sprint.projectName || "-"}</p>
          </div>

          <div>
            <span className="text-sm text-muted-foreground">مدیر اسپرینت:</span>
            <p className="font-medium">
              {sprint.sprintManagerUserFullName ||
                sprint.sprintManagerUserName ||
                "-"}
            </p>
          </div>

          <div>
            <span className="text-sm text-muted-foreground">مدت:</span>
            <p>
              <Badge variant="secondary">
                {sprint.sprintDurationWeeksTitle ||
                  getSprintDurationLabel(sprint.sprintDurationWeeks)}
              </Badge>
            </p>
          </div>

          <div>
            <span className="text-sm text-muted-foreground">وضعیت:</span>
            <p>
              <Badge variant="outline">
                {sprint.stateTitle || getSprintStateLabel(sprint.state)}
              </Badge>
            </p>
          </div>

          <div>
            <span className="text-sm text-muted-foreground">تاریخ شروع:</span>
            <p className="font-medium">{formatJalali(sprint.startDate)}</p>
          </div>

          <div>
            <span className="text-sm text-muted-foreground">تاریخ پایان:</span>
            <p className="font-medium">{formatJalali(sprint.endDate)}</p>
          </div>

          <div>
            <span className="text-sm text-muted-foreground">ساعات متعهد:</span>
            <p className="font-medium">{sprint.capacityHoursCommitted || 0}</p>
          </div>

          <div>
            <span className="text-sm text-muted-foreground">
              ساعات استفاده شده:
            </span>
            <p className="font-medium">{sprint.capacityHoursUsed || 0}</p>
          </div>

          <div>
            <span className="text-sm text-muted-foreground">
              سرعت به دست آمده:
            </span>
            <p className="font-medium">{sprint.achievedVelocity || 0}</p>
          </div>

          <div className="col-span-2">
            <span className="text-sm text-muted-foreground">هدف:</span>
            <p className="font-medium">{sprint.goal || "-"}</p>
          </div>

          {sprint.sprintReviewNotes && (
            <div className="col-span-2">
              <span className="text-sm text-muted-foreground">
                یادداشت‌های بررسی:
              </span>
              <p className="font-medium">{sprint.sprintReviewNotes}</p>
            </div>
          )}

          {sprint.retrospective && (
            <div className="col-span-2">
              <span className="text-sm text-muted-foreground">بازنگری:</span>
              <p className="font-medium">{sprint.retrospective}</p>
            </div>
          )}

          {sprint.reason && (
            <div className="col-span-2">
              <span className="text-sm text-muted-foreground">دلیل:</span>
              <p className="font-medium">{sprint.reason}</p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
