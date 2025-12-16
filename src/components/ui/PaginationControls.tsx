// "use client";

// import {
//   Pagination,
//   PaginationContent,
//   PaginationItem,
//   PaginationLink,
//   PaginationNext,
//   PaginationPrevious,
// } from "@/src/components/ui/pagination";
// import { useLang } from "@/src/providers/LanguageProvider";

// interface Props {
//   pageIndex: number;
//   totalPages: number;
//   hasNextPage: boolean;
//   hasPreviousPage: boolean;
//   onPrev: () => void;
//   onNext: () => void;
//   onGoPage: (page: number) => void;
// }

// export default function PaginationControls({
//   pageIndex,
//   totalPages,
//   hasNextPage,
//   hasPreviousPage,
//   onPrev,
//   onNext,
//   onGoPage,
// }: Props) {
//   const { lang } = useLang();
//   return (
//     <Pagination className="mt-4 ">
//       <PaginationContent
//         className={`${lang === "fa" ? "flex-row-reverse" : "flex-row"}`}
//       >
//         {/* PREVIOUS */}
//         <PaginationItem>
//           <PaginationPrevious
//             onClick={hasPreviousPage ? onPrev : undefined}
//             className={!hasPreviousPage ? "pointer-events-none opacity-50" : ""}
//           />
//         </PaginationItem>

//         {/* PAGE NUMBERS */}
//         {Array.from(
//           { length: Math.max(totalPages || 1, 1) },
//           (_, i) => i + 1
//         ).map((page) => (
//           <PaginationItem key={page}>
//             <PaginationLink
//               onClick={() => onGoPage(page)}
//               isActive={pageIndex === page}
//             >
//               {page}
//             </PaginationLink>
//           </PaginationItem>
//         ))}

//         {/* NEXT */}
//         <PaginationItem>
//           <PaginationNext
//             onClick={hasNextPage ? onNext : undefined}
//             className={!hasNextPage ? "pointer-events-none opacity-50" : ""}
//           />
//         </PaginationItem>
//       </PaginationContent>
//     </Pagination>
//   );
// }

"use client";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/src/components/ui/pagination";
import { useLang } from "@/src/providers/LanguageProvider";

interface Props {
  pageIndex: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  onPrev: () => void;
  onNext: () => void;
  onGoPage: (page: number) => void;
}

export default function PaginationControls({
  pageIndex,
  totalPages,
  hasNextPage,
  hasPreviousPage,
  onPrev,
  onNext,
  onGoPage,
}: Props) {
  const { lang } = useLang();

  return (
    <div className="mt-6 flex justify-center">
      <Pagination>
        <PaginationContent
          className={`gap-1 ${lang === "fa" ? "flex-row-reverse" : "flex-row"}`}
        >
          {/* PREVIOUS */}
          <PaginationItem>
            <PaginationPrevious
              onClick={hasPreviousPage ? onPrev : undefined}
              className={`rounded-xl ${
                !hasPreviousPage
                  ? "pointer-events-none opacity-40"
                  : "hover:bg-indigo-50 dark:hover:bg-indigo-900/30 hover:text-indigo-600 dark:hover:text-indigo-400"
              }`}
            />
          </PaginationItem>

          {/* PAGE NUMBERS */}
          {Array.from(
            { length: Math.max(totalPages || 1, 1) },
            (_, i) => i + 1
          ).map((page) => (
            <PaginationItem key={page}>
              <PaginationLink
                onClick={() => onGoPage(page)}
                isActive={pageIndex === page}
                className={`rounded-xl ${
                  pageIndex === page
                    ? "bg-indigo-600 text-white hover:bg-indigo-700"
                    : "hover:bg-gray-100 dark:hover:bg-gray-700"
                }`}
              >
                {page}
              </PaginationLink>
            </PaginationItem>
          ))}

          {/* NEXT */}
          <PaginationItem>
            <PaginationNext
              onClick={hasNextPage ? onNext : undefined}
              className={`rounded-xl ${
                !hasNextPage
                  ? "pointer-events-none opacity-40"
                  : "hover:bg-indigo-50 dark:hover:bg-indigo-900/30 hover:text-indigo-600 dark:hover:text-indigo-400"
              }`}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
