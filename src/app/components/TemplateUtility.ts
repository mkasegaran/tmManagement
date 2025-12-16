export const SkillCategories = [
  { value: 1, label: "بک‌اند" },
  { value: 2, label: "فرانت‌اند" },
  { value: 3, label: "دیتابیس" },
  { value: 4, label: "دوآپس" },
  { value: 5, label: "اپ موبایل" },
  { value: 6, label: "مهارت‌های نرم" },
  { value: 7, label: "تستینگ" },
];
export function getCategoryLabel(value: number) {
  return SkillCategories.find((x) => x.value === value)?.label || "";
}

export const degreeTitle = [
  { value: 1, label: "دیپلم" },
  { value: 2, label: "فوق دیپلم" },
  { value: 3, label: "لیسانس" },
  { value: 4, label: "فوق لیسانس" },
  { value: 5, label: "دکتری" },
  { value: 6, label: "تحقیقات پسا دکترا" },
];
export function getDegreeLabel(value: number) {
  return degreeTitle.find((x) => x.value === value)?.label || "";
}

export const skillLevels = [
  { value: 1, label: "مبتدی" },
  { value: 2, label: "تازه‌کار پیشرفته" },
  { value: 3, label: "کارآمد (Mid-Level)" },
  { value: 4, label: "ماهر (Senior)" },
  { value: 5, label: "متخصص (Principal/Lead)" },
];
export function getSkillLabel(value: number) {
  return SkillCategories.find((x) => x.value === value)?.label || "";
}
