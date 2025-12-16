// // "use client";

// // import { Button } from "@/src/components/ui/button";
// // import DialogForm from "@/src/components/ui/DialogForm";
// // import DropdownField from "@/src/components/ui/DropdownField";
// // import { useForm } from "react-hook-form";
// // import { useState, useEffect } from "react";
// // import { IoMdAdd } from "react-icons/io";
// // import { RiDeleteBinLine } from "react-icons/ri";
// // import { SkillCategories, skillLevels } from "../../components/TemplateUtility";
// // import { getUserSkills } from "@/src/services/userService";
// // import { UserSkill } from "@/src/types/user";
// // import { useUsers } from "@/src/hooks/useUsers";
// // import { toast } from "sonner";

// // interface LocalUserSkill {
// //   id: number; // موقت برای UI
// //   skillCategory: number;
// //   skillCategoryTitle: string;
// //   level: number;
// //   levelTitle: string;
// // }

// // interface SkillUsersProps {
// //   userId: number;
// //   open: boolean;
// //   onOpenChange: (v: boolean) => void;
// // }

// // export default function SkillUsers({
// //   userId,
// //   open,
// //   onOpenChange,
// // }: SkillUsersProps) {
// //   const [skills, setSkills] = useState<LocalUserSkill[]>([]); // جدول UI

// //   const {
// //     control,
// //     handleSubmit,
// //     reset,
// //     formState: { errors },
// //   } = useForm({
// //     mode: "onChange",
// //     defaultValues: {
// //       skillCategory: null,
// //       level: null,
// //     },
// //   });

// //   const { addUserSkills } = useUsers();

// //   // بارگذاری مهارت‌های موجود کاربر
// //   useEffect(() => {
// //     if (!open) return;
// //     const fetchSkills = async () => {
// //       const userSkills = await getUserSkills(userId);
// //       const formattedSkills: LocalUserSkill[] = userSkills.map((s) => ({
// //         id: s.id || Date.now() + Math.random(),
// //         skillCategory: s.skillCategory,
// //         skillCategoryTitle: s.skillCategoryTitle,
// //         level: s.level,
// //         levelTitle: s.levelTitle,
// //       }));
// //       setSkills(formattedSkills);
// //     };
// //     fetchSkills();
// //   }, [userId, open]);

// //   // افزودن مهارت به UI
// //   const addSkill = (data: any) => {
// //     const newSkill: LocalUserSkill = {
// //       id: Date.now() + Math.random(),
// //       skillCategory: data.skillCategory,
// //       skillCategoryTitle:
// //         SkillCategories.find((x) => x.value === data.skillCategory)?.label ||
// //         "",
// //       level: data.level,
// //       levelTitle: skillLevels.find((x) => x.value === data.level)?.label || "",
// //     };
// //     setSkills((prev) => [...prev, newSkill]); // فقط UI آپدیت می‌شود
// //     reset();
// //   };

// //   // حذف مهارت از UI
// //   const deleteSkill = (id: number) => {
// //     setSkills((prev) => prev.filter((s) => s.id !== id)); // فقط UI آپدیت می‌شود
// //   };

// //   // ارسال کل جدول به سرور
// //   const onSubmit = async () => {
// //     let payload: UserSkill = {
// //       userId,
// //       userSkills: [],
// //     };

// //     // اگر مهارتی وجود دارد، فقط موارد معتبر ارسال شوند
// //     if (skills.length > 0) {
// //       payload.userSkills = skills
// //         .filter((s) => s.skillCategory !== null && s.level !== null)
// //         .map((s) => ({
// //           skillId: s.skillCategory!,
// //           level: s.level!,
// //         }));
// //     }

// //     const success = await addUserSkills(payload);

// //     if (success) {
// //       onOpenChange(false);
// //     }
// //   };

// //   return (
// //     <DialogForm open={open} onOpenChange={onOpenChange} title="مهارت‌های کاربر">
// //       {/* INPUT ROW */}
// //       <form onSubmit={handleSubmit(addSkill)}>
// //         <div className="grid grid-cols-1 md:grid-cols-[6fr_6fr_1fr] gap-3 items-center">
// //           <DropdownField
// //             name="skillCategory"
// //             control={control}
// //             options={SkillCategories}
// //             label="دسته‌بندی"
// //             error={errors.skillCategory?.message}
// //           />
// //           <DropdownField
// //             name="level"
// //             control={control}
// //             options={skillLevels}
// //             label="سطح"
// //             error={errors.level?.message}
// //           />
// //           <Button variant="default" size="icon" type="submit" title="افزودن">
// //             <IoMdAdd size={20} />
// //           </Button>
// //         </div>
// //       </form>

// //       {/* SKILLS LIST */}
// //       <div className="mt-1 border rounded-lg p-2 max-h-60 overflow-y-auto">
// //         {skills.length === 0 ? (
// //           <p className="text-gray-500 text-center text-sm">
// //             مهارتی اضافه نشده است
// //           </p>
// //         ) : (
// //           <>
// //             <div className="grid grid-cols-1 md:grid-cols-[6fr_6fr_1fr] gap-2 font-bold border-b pb-1 text-sm">
// //               <div>دسته‌بندی</div>
// //               <div>سطح</div>
// //               <div className="text-center">حذف</div>
// //             </div>

// //             <div className="space-y-1">
// //               {skills.map((skill) => (
// //                 <div
// //                   key={skill.id}
// //                   className="grid grid-cols-1 md:grid-cols-[6fr_6fr_1fr] gap-2 items-center border-b pb-1"
// //                 >
// //                   <div className="text-sm">{skill.skillCategoryTitle}</div>
// //                   <div className="text-sm">{skill.levelTitle}</div>
// //                   <div className="text-center">
// //                     <Button
// //                       variant="link"
// //                       size="icon"
// //                       onClick={() => deleteSkill(skill.id)}
// //                     >
// //                       <RiDeleteBinLine size={20} />
// //                     </Button>
// //                   </div>
// //                 </div>
// //               ))}
// //             </div>
// //           </>
// //         )}
// //       </div>

// //       {/* CREATE BUTTON */}
// //       <div className="flex flex-row-reverse gap-2 mt-4">
// //         <Button variant="default" onClick={onSubmit}>
// //           ثبت نهایی
// //         </Button>
// //       </div>
// //     </DialogForm>
// //   );
// // }
// "use client";

// import { Button } from "@/src/components/ui/button";
// import DialogForm from "@/src/components/ui/DialogForm";
// import DropdownField from "@/src/components/ui/DropdownField";
// import { useForm } from "react-hook-form";
// import { useState, useEffect } from "react";
// import { IoMdAdd } from "react-icons/io";
// import { RiDeleteBinLine } from "react-icons/ri";
// // import { SkillCategories, skillLevels } from "@/src/components/TemplateUtility";
// import { getUserSkills } from "@/src/services/userService";
// import { UserSkill, CreateUserSkills } from "@/src/types/user";
// import { useUsers } from "@/src/hooks/useUsers";
// import { toast } from "sonner";
// import { SkillCategories, skillLevels } from "../../components/TemplateUtility";

// interface LocalUserSkill {
//   id: number; // For UI only
//   skillCategory: number;
//   skillCategoryTitle: string;
//   level: number;
//   levelTitle: string;
// }

// interface SkillUsersProps {
//   userId: number;
//   open: boolean;
//   onOpenChange: (v: boolean) => void;
// }

// export default function SkillUsers({
//   userId,
//   open,
//   onOpenChange,
// }: SkillUsersProps) {
//   const [skills, setSkills] = useState<LocalUserSkill[]>([]);

//   const {
//     control,
//     handleSubmit,
//     reset,
//     formState: { errors },
//   } = useForm({
//     mode: "onChange",
//     defaultValues: {
//       skillCategory: null,
//       level: null,
//     },
//   });

//   const { addUserSkills } = useUsers();

//   // ============================
//   // 📌 Load existing skills
//   // ============================
//   useEffect(() => {
//     if (!open) return;

//     const fetchSkills = async () => {
//       const userSkills = await getUserSkills(userId);

//       const formatted: LocalUserSkill[] = userSkills.map((s) => ({
//         id: s.id ?? Date.now() + Math.random(),
//         skillCategory: s.skillCategory,
//         skillCategoryTitle: s.skillCategoryTitle,
//         level: s.level,
//         levelTitle: s.levelTitle,
//       }));

//       setSkills(formatted);
//     };

//     fetchSkills();
//   }, [userId, open]);

//   // ============================
//   // 📌 Add skill to UI only
//   // ============================
//   const addSkill = (data: any) => {
//     const exists = skills.some((s) => s.skillCategory === data.skillCategory);

//     if (exists) {
//       return toast.error("این مهارت قبلاً اضافه شده است.");
//     }

//     const newSkill: LocalUserSkill = {
//       id: Date.now() + Math.random(),
//       skillCategory: data.skillCategory,
//       skillCategoryTitle:
//         SkillCategories.find((x) => x.value === data.skillCategory)?.label ||
//         "",
//       level: data.level,
//       levelTitle: skillLevels.find((x) => x.value === data.level)?.label || "",
//     };

//     setSkills((prev) => [...prev, newSkill]);
//     reset();
//   };

//   // ============================
//   // 📌 Delete from UI
//   // ============================
//   const deleteSkill = (id: number) => {
//     setSkills((prev) => prev.filter((s) => s.id !== id));
//   };

//   // ============================
//   // 📌 Submit to server
//   // ============================
//   const onSubmit = async () => {
//     const payload: CreateUserSkills = {
//       userId,
//       userSkills: [],
//     };

//     if (skills.length > 0) {
//       payload.userSkills = skills
//         .filter((s) => s.skillCategory && s.level)
//         .map((s) => ({
//           skillId: s.skillCategory,
//           level: s.level,
//         }));
//     }

//     const ok = await addUserSkills(payload);

//     if (ok) {
//       toast.success("مهارت‌ها با موفقیت ذخیره شدند!");
//       onOpenChange(false);
//     }
//   };

//   return (
//     <DialogForm
//       open={open}
//       onOpenChange={onOpenChange}
//       className="text-sm"
//       title="مهارت‌های کاربر"
//     >
//       {/* INPUT ROW */}
//       <form onSubmit={handleSubmit(addSkill)}>
//         <div className="grid grid-cols-1 md:grid-cols-[6fr_6fr_1fr] gap-3 items-center">
//           <DropdownField
//             name="skillCategory"
//             control={control}
//             options={SkillCategories}
//             label="دسته‌بندی"
//             error={errors.skillCategory?.message}
//           />
//           <DropdownField
//             name="level"
//             control={control}
//             options={skillLevels}
//             label="سطح"
//             error={errors.level?.message}
//           />
//           <Button variant="default" size="icon" type="submit" title="افزودن">
//             <IoMdAdd size={20} />
//           </Button>
//         </div>
//       </form>

//       {/* SKILLS LIST */}
//       <div className="mt-1 rounded-lg p-2 max-h-60 overflow-y-auto">
//         {skills.length === 0 ? (
//           <p className="text-gray-500 text-center text-sm">
//             مهارتی اضافه نشده است
//           </p>
//         ) : (
//           <>
//             <div className="grid grid-cols-1 md:grid-cols-[6fr_6fr_1fr] gap-2 font-bold border-b pb-1 text-sm">
//               <div>دسته‌بندی</div>
//               <div>سطح</div>
//               <div className="text-center">حذف</div>
//             </div>

//             <div className="space-y-1">
//               {skills.map((skill) => (
//                 <div
//                   key={skill.id}
//                   className="grid grid-cols-1 md:grid-cols-[6fr_6fr_1fr] gap-2 items-center border-b pb-1"
//                 >
//                   <div className="text-sm">{skill.skillCategoryTitle}</div>
//                   <div className="text-sm">{skill.levelTitle}</div>
//                   <div className="text-center">
//                     <Button
//                       variant="link"
//                       size="icon"
//                       onClick={() => deleteSkill(skill.id)}
//                     >
//                       <RiDeleteBinLine size={20} />
//                     </Button>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </>
//         )}
//       </div>

//       {/* SUBMIT BUTTON */}
//       <div className="flex flex-row-reverse gap-2 mt-4">
//         <Button variant="default" onClick={onSubmit}>
//           ثبت نهایی
//         </Button>
//       </div>
//     </DialogForm>
//   );
// }

"use client";

import { Button } from "@/src/components/ui/button";
import DialogForm from "@/src/components/ui/DialogForm";
import DropdownField from "@/src/components/ui/DropdownField";
import { useForm } from "react-hook-form";
import { useState, useEffect } from "react";
import { IoMdAdd } from "react-icons/io";
import { RiDeleteBinLine } from "react-icons/ri";
import { getUserSkills } from "@/src/services/userService";
import { getAllSkills, SkillListItem } from "@/src/services/skillService";
import { CreateUserSkills } from "@/src/types/user";
import { useUsers } from "@/src/hooks/useUsers";
import { toast } from "sonner";
import { skillLevels } from "../../components/TemplateUtility";

interface LocalUserSkill {
  id: number;
  skillId: number;
  skillTitle: string;
  level: number;
  levelTitle: string;
}

interface SkillUsersProps {
  userId: number;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}

export default function SkillUsers({
  userId,
  open,
  onOpenChange,
}: SkillUsersProps) {
  const [skills, setSkills] = useState<LocalUserSkill[]>([]);
  const [skillOptions, setSkillOptions] = useState<
    { value: number; label: string }[]
  >([]);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      skillId: null,
      level: null,
    },
  });

  const { addUserSkills } = useUsers();

  // Load skill options from API
  useEffect(() => {
    const loadSkillOptions = async () => {
      try {
        const allSkills = await getAllSkills();
        const options = allSkills.map((s: SkillListItem) => ({
          value: s.id,
          label: s.title,
        }));
        setSkillOptions(options);
      } catch (error) {
        toast.error("خطا در بارگذاری لیست مهارت‌ها");
      }
    };
    loadSkillOptions();
  }, []);

  // Load user skills when modal opens
  useEffect(() => {
    if (!open) {
      setSkills([]);
      reset();
      return;
    }

    const fetchSkills = async () => {
      try {
        const userSkills = await getUserSkills(userId);

        const formatted: LocalUserSkill[] = userSkills.map((s: any) => ({
          id: s.id ?? Date.now() + Math.random(),
          skillId: s.skillId ?? s.skill ?? s.skillCategory,
          skillTitle: s.skillTitle ?? s.title ?? s.skillCategoryTitle,
          level: s.level,
          levelTitle: s.levelTitle,
        }));

        setSkills(formatted);
      } catch (error) {
        console.error("Failed to fetch user skills:", error);
        setSkills([]);
      }
    };

    fetchSkills();
  }, [userId, open]);

  const addSkill = (data: any) => {
    if (!data.skillId) {
      return toast.error("لطفاً یک مهارت انتخاب کنید.");
    }
    if (!data.level) {
      return toast.error("لطفاً سطح مهارت را انتخاب کنید.");
    }

    const selectedSkillTitle =
      skillOptions.find((x) => x.value === data.skillId)?.label || "";

    // چک تکراری فقط بر اساس skillTitle در UI
    const existsByTitle = skills.some(
      (s) =>
        s.skillTitle?.toLowerCase().trim() ===
        selectedSkillTitle?.toLowerCase().trim()
    );

    if (existsByTitle) {
      return toast.error("این مهارت قبلاً اضافه شده است.");
    }

    const newSkill: LocalUserSkill = {
      id: Date.now() + Math.random(),
      skillId: data.skillId,
      skillTitle: selectedSkillTitle,
      level: data.level,
      levelTitle: skillLevels.find((x) => x.value === data.level)?.label || "",
    };

    setSkills((prev) => [...prev, newSkill]);
    reset();
  };

  const deleteSkill = (id: number) => {
    setSkills((prev) => prev.filter((s) => s.id !== id));
  };

  const onSubmit = async () => {
    const payload: CreateUserSkills = {
      userId,
      userSkills: [],
    };

    if (skills.length > 0) {
      payload.userSkills = skills
        .filter((s) => s.skillId && s.level)
        .map((s) => ({
          skillId: s.skillId,
          level: s.level,
        }));
    }

    const ok = await addUserSkills(payload);

    if (ok) {
      toast.success("مهارت‌ها با موفقیت ذخیره شدند!");
      onOpenChange(false);
    }
  };

  return (
    <DialogForm
      open={open}
      onOpenChange={onOpenChange}
      title="مدیریت مهارت‌های کاربر"
    >
      {/* INPUT ROW */}
      <form onSubmit={handleSubmit(addSkill)}>
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_auto] gap-3 items-end">
          <DropdownField
            name="skillId"
            control={control}
            options={skillOptions}
            label="مهارت"
            error={errors.skillId?.message}
          />
          <DropdownField
            name="level"
            control={control}
            options={skillLevels}
            label="سطح مهارت"
            error={errors.level?.message}
          />
          <Button
            variant="default"
            size="icon"
            type="submit"
            title="افزودن"
            className="bg-indigo-600 hover:bg-indigo-700 rounded-xl h-10 w-10"
          >
            <IoMdAdd className="w-5 h-5" />
          </Button>
        </div>
      </form>

      {/* SKILLS LIST */}
      <div className="mt-6 bg-gray-50 dark:bg-gray-900/50 rounded-xl p-4 max-h-80 overflow-y-auto custom-scrollbar">
        {skills.length === 0 ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg
                className="w-8 h-8 text-gray-400 dark:text-gray-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">
              هیچ مهارتی ثبت نشده است
            </p>
            <p className="text-gray-400 dark:text-gray-500 text-xs mt-1">
              از فرم بالا مهارت جدید اضافه کنید
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {skills.map((skill) => (
              <div
                key={skill.id}
                className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-gray-800 dark:text-gray-200 text-sm">
                        {skill.skillTitle}
                      </span>
                      <span className="bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-xs font-bold px-2 py-0.5 rounded-full">
                        {skill.levelTitle}
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full bg-gray-200 dark:bg-gray-700 h-1.5 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-300"
                        style={{ width: `${(skill.level / 5) * 100}%` }}
                      />
                    </div>
                  </div>

                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => deleteSkill(skill.id)}
                    className="hover:bg-red-50 dark:hover:bg-red-900/30 hover:text-red-600 dark:hover:text-red-400 rounded-xl shrink-0"
                  >
                    <RiDeleteBinLine className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* SUBMIT BUTTON */}
      <div className="flex flex-row-reverse gap-2 mt-6">
        <Button
          variant="default"
          onClick={onSubmit}
          className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl px-6"
        >
          ذخیره تغییرات
        </Button>
        <Button
          variant="outline"
          onClick={() => onOpenChange(false)}
          className="rounded-xl"
        >
          انصراف
        </Button>
      </div>
    </DialogForm>
  );
}
