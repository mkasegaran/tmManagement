import { z } from "zod";

export const projectSchema = z.object({
  name: z.string().min(1, "Name is required"),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  adminProjectUserId: z.string().min(1, "User ID required"),
});

export type ProjectFormValues = z.infer<typeof projectSchema>;

export const  SkillSchema = z.object({
  title: z.string().min(1, "عنوان الزامی است"),
  category: z.number().min(1, "دسته‌بندی الزامی است"),
  aliases: z.string().min(1, "نام‌های دیگر الزامی است"),
});

export type SkillForm = z.infer<typeof SkillSchema>;
