// "use client";

// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
// } from "@/src/components/ui/dialog";
// import {
//   Tabs,
//   TabsList,
//   TabsTrigger,
//   TabsContent,
// } from "@/src/components/ui/tabs";
// import { User } from "@/src/types/user";

// export default function ViewUsers({ user, open, onOpenChange }: any) {
//   const info = user.userInfo || {};
//   const skills = user.skills || [];

//   // تابع انتخاب رنگ نوار بر اساس سطح
//   const getLevelColor = (level: number) => {
//     if (level <= 2) return "bg-red-500";
//     if (level === 3) return "bg-yellow-500";
//     if (level === 4) return "bg-blue-500";
//     return "bg-green-500";
//   };

//   return (
//     <Dialog open={open} onOpenChange={onOpenChange}>
//       <DialogContent className="max-w-2xl">
//         <DialogHeader>
//           <DialogTitle className="text-md font-bold">مشاهده کاربر</DialogTitle>
//         </DialogHeader>

//         <Tabs defaultValue="info" className="w-full mt-4" dir="rtl">
//           <TabsList className="grid grid-cols-2">
//             <TabsTrigger value="info">مشخصات</TabsTrigger>
//             <TabsTrigger value="skills">مهارت‌ها</TabsTrigger>
//           </TabsList>

//           {/* مشخصات */}
//           <TabsContent value="info" className="p-4">
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
//               <Field label="نام" value={info.firstName} />
//               <Field label="نام خانوادگی" value={info.lastName} />
//               <Field label="ایمیل" value={info.email} />
//               <Field label="موبایل" value={info.mobile} />
//               <Field label="شماره ملی" value={info.nationalId} />
//               <Field
//                 label="تاریخ تولد"
//                 value={info.birthDate?.substring(0, 10)}
//               />
//               <Field label="مدرک تحصیلی" value={info.degreeTitle} />
//               <Field label="آدرس" value={info.address} className="col-span-2" />
//             </div>
//           </TabsContent>

//           {/* مهارت‌ها */}
//           <TabsContent value="skills" className="p-4">
//             {skills.length === 0 && (
//               <div className="text-gray-500 text-center text-sm">
//                 هیچ مهارتی ثبت نشده است.
//               </div>
//             )}

//             {skills.length > 0 && (
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 {skills.map((s: any) => (
//                   <div
//                     key={s.id}
//                     className="border rounded-xl p-2 shadow-sm bg-white hover:shadow-md transition-all duration-200"
//                   >
//                     {/* سطح مهارت */}
//                     <div className="flex justify-between items-center mb-2">
//                       <span className="font-semibold text-gray-800 text-sm">
//                         {s.levelTitle}
//                       </span>
//                       <span className="text-sm text-gray-600 ">
//                         {s.level} / 5
//                       </span>
//                     </div>

//                     {/* نوار پیشرفت */}
//                     <div className="w-full bg-gray-200 h-2 rounded-full mb-2">
//                       <div
//                         className={`h-2 rounded-full ${getLevelColor(s.level)}`}
//                         style={{ width: `${(s.level / 5) * 100}%` }}
//                       />
//                     </div>

//                     {/* دسته‌بندی */}
//                     <div className="text-xs text-gray-600">
//                       دسته‌بندی: {s.skillCategoryTitle}
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </TabsContent>
//         </Tabs>
//       </DialogContent>
//     </Dialog>
//   );
// }

// function Field({ label, value, className = "" }: any) {
//   return (
//     <div className={`flex flex-col ${className}`}>
//       <span className="text-gray-500 text-xs">{label}</span>
//       <span className="font-medium text-gray-800 break-words">
//         {value || "-"}
//       </span>
//     </div>
//   );
// }

"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/src/components/ui/dialog";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/src/components/ui/tabs";
import { User, UserSkill } from "@/src/types/user";
import { getUserSkills } from "@/src/services/userService";
import ProfileImage from "@/src/components/ui/ProfileImage";

export default function ViewUsers({ user, open, onOpenChange }: any) {
  const info = user.userInfo || {};
  const [skills, setSkills] = useState<UserSkill[]>([]);
  const [loading, setLoading] = useState(false);

  // Load skills when dialog opens
  useEffect(() => {
    if (!open || !user?.id) return;

    const fetchSkills = async () => {
      setLoading(true);
      try {
        const userSkills = await getUserSkills(user.id);
        setSkills(userSkills);
      } catch (error) {
        console.error("Failed to load skills:", error);
        setSkills([]);
      } finally {
        setLoading(false);
      }
    };

    fetchSkills();
  }, [open, user?.id]);

  const getLevelColor = (level: number) => {
    if (level <= 2) return "from-red-500 to-orange-500";
    if (level === 3) return "from-yellow-500 to-amber-500";
    if (level === 4) return "from-blue-500 to-cyan-500";
    return "from-green-500 to-emerald-500";
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl rounded-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-gray-800 dark:text-white">
            پروفایل کاربر
          </DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="info" className="w-full mt-4" dir="rtl">
          <TabsList className="grid grid-cols-2 bg-gray-100 dark:bg-gray-800 p-1 rounded-xl">
            <TabsTrigger
              value="info"
              className="rounded-lg data-[state=active]:bg-white dark:data-[state=active]:bg-gray-700"
            >
              مشخصات فردی
            </TabsTrigger>
            <TabsTrigger
              value="skills"
              className="rounded-lg data-[state=active]:bg-white dark:data-[state=active]:bg-gray-700"
            >
              مهارت‌ها ({skills.length})
            </TabsTrigger>
          </TabsList>

          {/* مشخصات */}
          <TabsContent value="info" className="p-6 mt-4">
            {/* Profile Image */}
            <div className="flex justify-center mb-6">
              <ProfileImage
                src={info.profileImage || info.fileInfo?.downloadUrl}
                alt={info.fullName || `${info.firstName} ${info.lastName}`}
                size="xl"
                bordered
                fallbackInitials={
                  info.firstName && info.lastName
                    ? `${info.firstName[0]}${info.lastName[0]}`
                    : undefined
                }
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Field label="نام" value={info.firstName} />
              <Field label="نام خانوادگی" value={info.lastName} />
              <Field label="ایمیل" value={info.email} icon="📧" />
              <Field label="موبایل" value={info.mobile} icon="📱" />
              <Field label="شماره ملی" value={info.nationalId} icon="🆔" />
              <Field
                label="تاریخ تولد"
                value={info.birthDate?.substring(0, 10)}
                icon="📅"
              />
              <Field label="مدرک تحصیلی" value={info.degreeTitle} icon="🎓" />
              <Field
                label="آدرس"
                value={info.address}
                className="col-span-2"
                icon="📍"
              />
            </div>
          </TabsContent>

          {/* مهارت‌ها */}
          <TabsContent value="skills" className="p-6 mt-4">
            {loading && (
              <div className="text-center py-8">
                <div className="animate-spin w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full mx-auto mb-3"></div>
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  در حال بارگذاری...
                </p>
              </div>
            )}

            {!loading && skills.length === 0 && (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-10 h-10 text-gray-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                    />
                  </svg>
                </div>
                <p className="text-gray-500 dark:text-gray-400 font-medium">
                  هیچ مهارتی ثبت نشده است
                </p>
              </div>
            )}

            {!loading && skills.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {skills.map((s: any) => (
                  <div
                    key={s.id}
                    className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl p-5 hover:shadow-lg transition-all duration-200"
                  >
                    {/* Header */}
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-bold text-gray-800 dark:text-white text-sm mb-1">
                          {s.skillTitle}
                        </h4>
                        <span className="text-xs text-gray-500 dark:text-gray-400 text-nowrap">
                          {s.levelTitle}
                        </span>
                      </div>
                      <span className="bg-white dark:bg-gray-700 text-indigo-600 dark:text-indigo-400 text-xs font-bold px-3 py-1 rounded-full border border-indigo-100 dark:border-indigo-800">
                        {s.level}/5
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full bg-gray-200 dark:bg-gray-700 h-2 rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${getLevelColor(
                          s.level
                        )} transition-all duration-500`}
                        style={{ width: `${(s.level / 5) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}

function Field({ label, value, className = "", icon }: any) {
  return (
    <div
      className={`bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4 border border-gray-100 dark:border-gray-700 ${className}`}
    >
      <div className="flex items-center gap-2 mb-1">
        {icon && <span className="text-lg">{icon}</span>}
        <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
          {label}
        </span>
      </div>
      <p className="font-semibold text-gray-800 dark:text-white break-words text-sm">
        {value || "-"}
      </p>
    </div>
  );
}
