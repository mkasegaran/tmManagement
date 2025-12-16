// Sprint State enum
export type SprintState = 1 | 2 | 3 | 4;

// Sprint Duration Weeks type
export type SprintDurationWeeks = 1 | 2 | 3 | 4;

export interface Sprint {
  id: number;
  title: string;
  goal?: string;
  sprintNumber?: number;
  sprintDurationWeeks: SprintDurationWeeks;
  sprintDurationWeeksTitle?: string;
  sprintManagerUserId: number;
  sprintManagerUserName?: string;
  sprintManagerUserFullName?: string;
  projectId: number;
  projectName?: string;
  startDate?: string;
  endDate?: string;
  state?: SprintState;
  stateTitle?: string;
  capacityHoursCommitted?: number;
  capacityHoursUsed?: number;
  achievedVelocity?: number;
  sprintReviewNotes?: string;
  retrospective?: string;
  aiAnalysisSummary?: string;
  reason?: string;
}

// Create Sprint payload
export interface CreateSprintPayload {
  projectId: number;
  sprintManagerUserId: number;
  title: string;
  sprintDurationWeeks: SprintDurationWeeks;
  goal?: string;
}

// Sprint state options
export const sprintStateOptions: { value: SprintState; label: string }[] = [
  { value: 1, label: "برنامه‌ریزی" },
  { value: 2, label: "در حال اجرا" },
  { value: 3, label: "تکمیل شده" },
  { value: 4, label: "لغو شده" },
];

// Sprint duration options
export const sprintDurationOptions: {
  value: SprintDurationWeeks;
  label: string;
}[] = [
  { value: 1, label: "۱ هفته" },
  { value: 2, label: "۲ هفته" },
  { value: 3, label: "۳ هفته" },
  { value: 4, label: "۴ هفته" },
];

// Helper functions
export const getSprintStateLabel = (value?: SprintState): string => {
  if (!value) return "-";
  return sprintStateOptions.find((opt) => opt.value === value)?.label || "-";
};

export const getSprintDurationLabel = (value?: SprintDurationWeeks): string => {
  if (!value) return "-";
  return sprintDurationOptions.find((opt) => opt.value === value)?.label || "-";
};
