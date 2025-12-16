// import { Label } from "@/src/components/ui/label";
// import { Input } from "@/src/components/ui/input";
// import { Textarea } from "@/src/components/ui/textarea";
// import { UseFormRegisterReturn } from "react-hook-form";

// interface FormFieldProps {
//   label: string;
//   error?: string;
//   register?: UseFormRegisterReturn;
//   textarea?: boolean; // 👈 اضافه شد
//   rows?: number; // 👈 اختیار برای کنترل ارتفاع
// }

// export default function FormField({
//   label,
//   error,
//   register,
//   textarea = false,
//   rows = 4,
// }: FormFieldProps) {
//   return (
//     <div className="flex flex-col gap-1 mb-4">
//       <Label>{label}</Label>

//       {textarea ? (
//         <Textarea
//           {...register}
//           rows={rows}
//           className={`${error ? "border-red-500" : ""}`}
//         />
//       ) : (
//         <Input {...register} className={`${error ? "border-red-500" : ""}`} />
//       )}

//       {error && <span className="text-red-500 text-xs">{error}</span>}
//     </div>
//   );
// }

import { Label } from "@/src/components/ui/label";
import { Input } from "@/src/components/ui/input";
import { Textarea } from "@/src/components/ui/textarea";
import { UseFormRegisterReturn } from "react-hook-form";

interface FormFieldProps {
  label: string;
  error?: string;
  register?: UseFormRegisterReturn;
  textarea?: boolean;
  rows?: number;
  value?: string;
  onChange?: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
}

export default function FormField({
  label,
  error,
  register,
  textarea = false,
  rows = 4,
  value,
  onChange,
}: FormFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
        {label}
      </Label>

      {textarea ? (
        <Textarea
          {...register}
          value={value}
          onChange={onChange}
          rows={rows}
          className={`rounded-xl border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50 focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 transition-all ${
            error ? "border-red-500 dark:border-red-400" : ""
          }`}
        />
      ) : (
        <Input
          {...register}
          value={value}
          onChange={onChange}
          className={`rounded-xl border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50 focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 transition-all ${
            error ? "border-red-500 dark:border-red-400" : ""
          }`}
        />
      )}

      {error && (
        <span className="text-red-500 dark:text-red-400 text-xs font-medium">
          {error}
        </span>
      )}
    </div>
  );
}
