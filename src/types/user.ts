// // export interface UserSkill {
// //   userId: number;
// //   userSkills: {
// //     skillId: number;
// //     level: number;
// //   }[];
// // }
// export interface UserSkill {
//   id?: number; // optional if not yet saved
//   userId: number;
//   skillCategory: number;
//   skillCategoryTitle: string;
//   skillTitle?: string;
//   level: number;
//   levelTitle: string;
// }

// export interface UserInfo {
//   // id: number;
//   firstName: string;
//   lastName: string;
//   fullName: string;
//   birthDate: string;
//   nationalId: string;
//   degree: number;
//   // degreeTitle: string;
//   gitHubUser: string;
//   gitLabUser: string;
//   email: string;
//   phoneNumber: string;
//   mobile: string;
//   telegramAccount: string;
//   whatsAppAccount: string;
//   address: string;
//   latitude: string;
//   longitude: string;
// }

// export interface User {
//   id: number;
//   userName: string;
//   experienceYears: number;
//   userInfo: UserInfo[];
//   userSkills: UserSkill[];
// }

import { FileInfo } from "./file";

export interface UserSkill {
  id: number;
  skillId: number;
  skillTitle: string;
  skillCategory: number;
  skillCategoryTitle: string;
  level: number;
  levelTitle: string;
}

export interface UserInfo {
  id: number;
  firstName: string;
  lastName: string;
  fullName: string;
  birthDate: string;
  nationalId: string;
  degree: number;
  degreeTitle: string;
  gitHubUser: string;
  gitLabUser: string;
  email: string;
  phoneNumber: string;
  mobile: string;
  telegramAccount: string | null;
  whatsAppAccount: string | null;
  address: string;
  latitude: string | null;
  longitude: string | null;
  profileImage?: string | null; // UUID of profile image
  fileInfo?: FileInfo | null; // Full file info from API
}

export interface User {
  id: number;
  userName: string;
  experienceYears: number;
  seniorityLevel: SeniorityLevel;
  seniorityLevelTitle?: string;
  userInfo: UserInfo;
  skills: UserSkill[];
}

export interface CreateUserSkills {
  userId: number;
  userSkills: {
    skillId: number;
    level: number;
  }[];
}

// Seniority Level enum
export type SeniorityLevel = 1 | 2 | 3 | 4;

// Seniority Level options for dropdown
export const seniorityLevelOptions: { value: SeniorityLevel; label: string }[] =
  [
    { value: 1, label: "جونیور" },
    { value: 2, label: "مدیوم" },
    { value: 3, label: "سینیر" },
    { value: 4, label: "لید" },
  ];

// Helper function to get seniority label
export const getSeniorityLabel = (value?: SeniorityLevel): string => {
  if (!value) return "-";
  return seniorityLevelOptions.find((opt) => opt.value === value)?.label || "-";
};
