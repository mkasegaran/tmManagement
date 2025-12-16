// // "use client";

// // import { Label } from "@/src/components/ui/label";
// // import {
// //   Select,
// //   SelectTrigger,
// //   SelectValue,
// //   SelectContent,
// //   SelectItem,
// // } from "@/src/components/ui/select";
// // import { Controller } from "react-hook-form";

// // interface DropdownFieldProps {
// //   name?: string; // برای RHF
// //   label: string;
// //   control?: any; // RHF control
// //   error?: string;
// //   value?: string; // Controlled
// //   onChange?: (val: string) => void; // Controlled
// //   options: { value: number | string; label: string }[];
// // }

// // // تبدیل مقدار اختیاری به string (برای Controlled) یا number (برای RHF)
// // function convertValue(val: any, controlled: boolean) {
// //   if (val === null || val === undefined || val === "")
// //     return controlled ? "" : null;
// //   if (!controlled && !isNaN(val)) return Number(val);
// //   return val.toString();
// // }

// // export default function DropdownField({
// //   name,
// //   label,
// //   control,
// //   error,
// //   value,
// //   onChange,
// //   options,
// // }: DropdownFieldProps) {
// //   // RHF version
// //   if (control && name) {
// //     return (
// //       <div className="mb-4">
// //         <Label className="block mb-1">{label}</Label>
// //         <Controller
// //           name={name}
// //           control={control}
// //           render={({ field }) => (
// //             <Select
// //               onValueChange={(val) => field.onChange(convertValue(val, false))}
// //               value={convertValue(field.value, true)}
// //               dir="rtl"
// //             >
// //               <SelectTrigger
// //                 className={`w-full ${error ? "border-red-500" : ""}`}
// //               >
// //                 <SelectValue placeholder="انتخاب کنید..." />
// //               </SelectTrigger>

// //               <SelectContent>
// //                 {options.map((opt) => (
// //                   <SelectItem key={opt.value} value={String(opt.value)}>
// //                     {opt.label}
// //                   </SelectItem>
// //                 ))}
// //               </SelectContent>
// //             </Select>
// //           )}
// //         />
// //         {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
// //       </div>
// //     );
// //   }

// //   // Controlled version (مثل SearchForm)
// //   return (
// //     <div className="mb-4">
// //       <Label className="block mb-1">{label}</Label>
// //       <Select
// //         onValueChange={(val) => onChange && onChange(convertValue(val, true))}
// //         value={convertValue(value, true)}
// //       >
// //         <SelectTrigger className={`w-full ${error ? "border-red-500" : ""}`}>
// //           <SelectValue placeholder="انتخاب کنید..." />
// //         </SelectTrigger>

// //         <SelectContent>
// //           {options.map((opt) => (
// //             <SelectItem key={opt.value} value={String(opt.value)}>
// //               {opt.label}
// //             </SelectItem>
// //           ))}
// //         </SelectContent>
// //       </Select>
// //       {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
// //     </div>
// //   );
// // }
// "use client";

// import { Label } from "@/src/components/ui/label";
// import {
//   Select,
//   SelectTrigger,
//   SelectValue,
//   SelectContent,
//   SelectItem,
// } from "@/src/components/ui/select";
// import { Controller } from "react-hook-form";

// interface DropdownFieldProps {
//   name?: string; // برای RHF
//   label: string;
//   control?: any; // RHF control
//   error?: string;
//   value?: string; // Controlled
//   onChange?: (val: string) => void; // Controlled
//   options: { value: number | string; label: string }[];
//   required?: boolean | string; // اضافه شد
// }

// function convertValue(val: any, controlled: boolean) {
//   if (val === null || val === undefined || val === "")
//     return controlled ? "" : null;
//   if (!controlled && !isNaN(val)) return Number(val);
//   return val.toString();
// }

// export default function DropdownField({
//   name,
//   label,
//   control,
//   error,
//   value,
//   onChange,
//   options,
//   required,
// }: DropdownFieldProps) {
//   // RHF version
//   if (control && name) {
//     return (
//       <div className="mb-4">
//         <Label className="block mb-1">{label}</Label>
//         <Controller
//           name={name}
//           control={control}
//           rules={{ required }}
//           render={({ field }) => (
//             <Select
//               onValueChange={(val) => field.onChange(convertValue(val, false))}
//               value={convertValue(field.value, true)}
//               dir="rtl"
//             >
//               <SelectTrigger
//                 className={`w-full ${error ? "border-red-500" : ""}`}
//               >
//                 <SelectValue placeholder="انتخاب کنید..." />
//               </SelectTrigger>

//               <SelectContent>
//                 {options.map((opt) => (
//                   <SelectItem key={opt.value} value={String(opt.value)}>
//                     {opt.label}
//                   </SelectItem>
//                 ))}
//               </SelectContent>
//             </Select>
//           )}
//         />
//         {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
//       </div>
//     );
//   }

//   // Controlled version
//   return (
//     <div className="mb-4">
//       <Label className="block mb-1">{label}</Label>
//       <Select
//         onValueChange={(val) => onChange && onChange(convertValue(val, true))}
//         value={convertValue(value, true)}
//       >
//         <SelectTrigger className={`w-full ${error ? "border-red-500" : ""}`}>
//           <SelectValue placeholder="انتخاب کنید..." />
//         </SelectTrigger>

//         <SelectContent>
//           {options.map((opt) => (
//             <SelectItem key={opt.value} value={String(opt.value)}>
//               {opt.label}
//             </SelectItem>
//           ))}
//         </SelectContent>
//       </Select>
//       {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
//     </div>
//   );
// }

"use client";

import { Label } from "@/src/components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/src/components/ui/select";
import { Controller } from "react-hook-form";

interface DropdownFieldProps {
  name?: string;
  label: string;
  control?: any;
  error?: string;
  value?: string;
  onChange?: (val: string) => void;
  options: { value: number | string; label: string }[];
  required?: boolean | string;
}

function convertValue(val: any, controlled: boolean) {
  if (val === null || val === undefined || val === "")
    return controlled ? "" : null;
  if (!controlled && !isNaN(val)) return Number(val);
  return val.toString();
}

export default function DropdownField({
  name,
  label,
  control,
  error,
  value,
  onChange,
  options,
  required,
}: DropdownFieldProps) {
  // RHF version
  if (control && name) {
    return (
      <div className="flex flex-col gap-1.5">
        <Label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
          {label}
        </Label>
        <Controller
          name={name}
          control={control}
          rules={{ required }}
          render={({ field }) => (
            <Select
              onValueChange={(val) => field.onChange(convertValue(val, false))}
              value={convertValue(field.value, true)}
              dir="rtl"
            >
              <SelectTrigger
                className={`rounded-xl border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50 focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 transition-all ${
                  error ? "border-red-500 dark:border-red-400" : ""
                }`}
              >
                <SelectValue placeholder="انتخاب کنید..." />
              </SelectTrigger>

              <SelectContent className="rounded-xl border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
                {options.map((opt) => (
                  <SelectItem
                    key={opt.value}
                    value={String(opt.value)}
                    className="rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-900/30 cursor-pointer"
                  >
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
        {error && (
          <span className="text-red-500 dark:text-red-400 text-xs font-medium">
            {error}
          </span>
        )}
      </div>
    );
  }

  // Controlled version
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
        {label}
      </Label>
      <Select
        onValueChange={(val) => onChange && onChange(convertValue(val, true))}
        value={convertValue(value, true)}
        dir="rtl"
      >
        <SelectTrigger
          className={`rounded-xl border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50 focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 transition-all ${
            error ? "border-red-500 dark:border-red-400" : ""
          }`}
        >
          <SelectValue placeholder="انتخاب کنید..." />
        </SelectTrigger>

        <SelectContent className="rounded-xl border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
          {options.map((opt) => (
            <SelectItem
              key={opt.value}
              value={String(opt.value)}
              className="rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-900/30 cursor-pointer"
            >
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {error && (
        <span className="text-red-500 dark:text-red-400 text-xs font-medium">
          {error}
        </span>
      )}
    </div>
  );
}
  