// "use client";

// import {
//   Collapsible,
//   CollapsibleContent,
// } from "@/src/components/ui/collapsible";
// import FormField from "../../components/ui/FormField";
// import DropdownField from "@/src/components/ui/DropdownField";
// import { Button } from "../../components/ui/button";
// import { SkillCategories } from "../components/TemplateUtility";

// interface Query {
//   title?: string;
//   category?: string;
//   description?: string;
// }

// interface SearchFormProps {
//   open: boolean;
//   onOpenChange: (value: boolean) => void;
//   query: Query;
//   setQuery: React.Dispatch<React.SetStateAction<Query>>;
//   onSearch: () => void;
//   onReset: () => void;
// }

// export default function SearchForm({
//   open,
//   onOpenChange,
//   query,
//   setQuery,
//   onSearch,
//   onReset,
// }: SearchFormProps) {
//   return (
//     <Collapsible open={open} onOpenChange={onOpenChange} className="mb-4">
//       <CollapsibleContent className="border p-4 rounded mt-2  space-y-4">
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4" dir="rtl">
//           {/* Category */}
//           <div>
//             <DropdownField
//               label="دسته‌بندی"
//               value={query.category || ""}
//               onChange={(val) =>
//                 setQuery((prev) => ({ ...prev, category: val }))
//               }
//               options={SkillCategories}
//             />
//           </div>

//           {/* Title */}
//           <div>
//             <FormField
//               label="عنوان"
//               value={query.title || ""}
//               onChange={(e) =>
//                 setQuery((prev) => ({ ...prev, title: e.target.value }))
//               }
//             />
//           </div>

//           {/* Description */}
//           <div>
//             <FormField
//               label="توضیحات"
//               value={query.description || ""}
//               onChange={(e) =>
//                 setQuery((prev) => ({ ...prev, description: e.target.value }))
//               }
//             />
//           </div>
//         </div>

//         {/* Buttons */}
//         <div className="flex gap-3 mt-2 justify-start" dir="rtl">
//           <Button variant="default" onClick={onSearch}>
//             search
//           </Button>
//           <Button variant="outline" onClick={onReset}>
//             back
//           </Button>
//         </div>
//       </CollapsibleContent>
//     </Collapsible>
//   );
// }

"use client";

import {
  Collapsible,
  CollapsibleContent,
} from "@/src/components/ui/collapsible";
import FormField from "../../components/ui/FormField";
import DropdownField from "@/src/components/ui/DropdownField";
import { Button } from "../../components/ui/button";
import { SkillCategories } from "../components/TemplateUtility";
import { IoSearch } from "react-icons/io5";
import { MdClear } from "react-icons/md";

interface Query {
  title?: string;
  category?: string;
  description?: string;
}

interface SearchFormProps {
  open: boolean;
  onOpenChange: (value: boolean) => void;
  query: Query;
  setQuery: React.Dispatch<React.SetStateAction<Query>>;
  onSearch: () => void;
  onReset: () => void;
}

export default function SearchForm({
  open,
  onOpenChange,
  query,
  setQuery,
  onSearch,
  onReset,
}: SearchFormProps) {
  return (
    <Collapsible open={open} onOpenChange={onOpenChange} className="mb-6">
      <CollapsibleContent className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4" dir="rtl">
          <div>
            <DropdownField
              label="دسته‌بندی"
              value={query.category || ""}
              onChange={(val) =>
                setQuery((prev) => ({ ...prev, category: val }))
              }
              options={SkillCategories}
            />
          </div>

          <div>
            <FormField
              label="عنوان"
              value={query.title || ""}
              onChange={(e) =>
                setQuery((prev) => ({ ...prev, title: e.target.value }))
              }
            />
          </div>

          <div>
            <FormField
              label="توضیحات"
              value={query.description || ""}
              onChange={(e) =>
                setQuery((prev) => ({ ...prev, description: e.target.value }))
              }
            />
          </div>
        </div>

        <div className="flex gap-3 mt-6 justify-start" dir="rtl">
          <Button
            variant="default"
            onClick={onSearch}
            className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl flex items-center gap-2"
          >
            <IoSearch className="w-4 h-4" />
            جستجو
          </Button>
          <Button
            variant="outline"
            onClick={onReset}
            className="rounded-xl flex items-center gap-2"
          >
            <MdClear className="w-4 h-4" />
            پاک کردن
          </Button>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
