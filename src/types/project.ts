// Priority levels for projects (numeric values for backend)
export type PriorityLevel = 1 | 2 | 3 | 4 | 5;

// Status options for projects (numeric values for backend)
export type ProjectStatus = 1 | 2 | 3 | 4 | 5;

// Project Role Type enum (matches backend)
export type ProjectRoleType = 1 | 2 | 3 | 4 | 5 | 6;

// Project member interface
export interface ProjectMember {
  id: number;
  userId: number;
  userName: string;
  role?: ProjectRoleType;
}

// Request payload for adding members
export interface AddProjectMembersRequest {
  projectId: number;
  userRoles: {
    userId: number;
    role: ProjectRoleType;
  }[];
}

// Simple user for dropdown
export interface SimpleUser {
  id: number;
  userName: string;
}

// Skill Level Type (1-5)
export type SkillLevelType = 1 | 2 | 3 | 4 | 5;

// Required Skill for project
export interface ProjectRequiredSkill {
  id?: number;
  skillId: number;
  skillName?: string;
  requiredLevel: SkillLevelType;
}

// Request payload for adding required skills
export interface AddProjectRequiredSkillsRequest {
  projectId: number;
  projectRequiredSkills: {
    skillId: number;
    requiredLevel: SkillLevelType;
  }[];
}

// Skill level options for dropdowns
export const skillLevelOptions: { value: SkillLevelType; label: string }[] = [
  { value: 1, label: "مبتدی" },
  { value: 2, label: "تازه‌کار پیشرفته" },
  { value: 3, label: "کارآمد (Mid-Level)" },
  { value: 4, label: "ماهر (Senior)" },
  { value: 5, label: "متخصص (Principal/Lead)" },
];

// Helper function to get skill level label
export const getSkillLevelLabel = (value?: SkillLevelType): string => {
  if (!value) return "-";
  return skillLevelOptions.find((opt) => opt.value === value)?.label || "-";
};

export interface Project {
  id: number;
  code: string;
  title: string;
  employer: string;
  description?: string;
  priorityLevel: PriorityLevel;
  status: ProjectStatus;
  startDate?: string;
  endDate?: string;
  isArchived: boolean;
  projectMembers?: ProjectMember[];
  projectRequiredSkills?: ProjectRequiredSkill[];
}

// Project role options for dropdowns
export const projectRoleOptions: { value: ProjectRoleType; label: string }[] = [
  { value: 1, label: "مدیر پروژه" },
  { value: 2, label: "مالک محصول" },
  { value: 3, label: "اسکرام مستر" },
  { value: 4, label: "توسعه‌دهنده" },
  { value: 5, label: "ذینفع" },
  { value: 6, label: "تستر" },
];

// Helper function to get role label
export const getRoleLabel = (value?: ProjectRoleType): string => {
  if (!value) return "-";
  return projectRoleOptions.find((opt) => opt.value === value)?.label || "-";
};

// Priority level options for dropdowns
export const priorityLevelOptions: { value: PriorityLevel; label: string }[] = [
  { value: 1, label: "Low" },
  { value: 2, label: "Medium" },
  { value: 3, label: "High" },
  { value: 4, label: "Critical" },
  { value: 5, label: "Urgent" },
];

// Status options for dropdowns
export const projectStatusOptions: { value: ProjectStatus; label: string }[] = [
  { value: 1, label: "Planning" },
  { value: 2, label: "Active" },
  { value: 3, label: "On Hold" },
  { value: 4, label: "Completed" },
  { value: 5, label: "Canceled" },
];

// Helper functions to get labels from numeric values
export const getPriorityLabel = (value: PriorityLevel): string => {
  return priorityLevelOptions.find((opt) => opt.value === value)?.label || "-";
};

export const getStatusLabel = (value: ProjectStatus): string => {
  return projectStatusOptions.find((opt) => opt.value === value)?.label || "-";
};
