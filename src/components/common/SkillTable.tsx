"use client";
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
  TableHead,
  TableHeader,
} from "@/src/components/ui/table";
import { Button } from "../ui/button";
import { Skill } from "@/src/types/skill";
import { getCategoryLabel } from "@/src/app/components/TemplateUtility";
import DeleteConfirm from "../ui/DeleteConfirm";
import { Pencil, Trash2, Sparkles, Code2 } from "lucide-react";

interface SkillTableProps {
  skills?: Skill[]; // optional, because it might be undefined initially
  onEdit: (skill: Skill) => void;
  onDelete: (id: number) => void;
}

export default function SkillTable({
  skills = [],
  onEdit,
  onDelete,
}: SkillTableProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden">
      <div className="overflow-x-auto custom-scrollbar">
        <Table className="w-full text-center border-collapse min-w-[600px]">
          <TableHeader>
            <TableRow className="bg-gray-50/80 dark:bg-gray-900/50 border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50/80 dark:hover:bg-gray-900/50">
              <TableHead className="px-6 py-5 text-center font-medium text-xs uppercase tracking-wider text-gray-400 dark:text-gray-500">
                عنوان مهارت
              </TableHead>
              <TableHead className="px-6 py-5 text-center font-medium text-xs uppercase tracking-wider text-gray-400 dark:text-gray-500">
                دسته‌بندی
              </TableHead>
              <TableHead className="px-6 py-5 text-center font-medium text-xs uppercase tracking-wider text-gray-400 dark:text-gray-500">
                توضیحات
              </TableHead>
              <TableHead className="px-6 py-5 text-center font-medium text-xs uppercase tracking-wider text-gray-400 dark:text-gray-500">
                عملیات
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody className="divide-y divide-gray-50 dark:divide-gray-700/50">
            {skills.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={4}
                  className="text-center py-12 text-gray-400 dark:text-gray-500"
                >
                  <div className="flex flex-col items-center gap-2">
                    <Sparkles className="w-12 h-12 opacity-30" />
                    <span>هیچ مهارتی یافت نشد</span>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              skills.map((u: Skill) => (
                <TableRow
                  key={u.id}
                  className="group hover:bg-indigo-50/30 dark:hover:bg-indigo-900/10 transition-colors duration-200"
                >
                  <TableCell className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-purple-600 dark:text-purple-400 shrink-0">
                        <Code2 className="w-5 h-5" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-gray-800 dark:text-gray-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                          {u.title}
                        </span>
                        <span className="text-[10px] text-gray-400 dark:text-gray-500 mt-0.5">
                          #{u.id}
                        </span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="px-6 py-4 text-center">
                    <span className="px-2.5 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-[11px] font-bold border border-gray-200 dark:border-gray-600">
                      {getCategoryLabel(u.category)}
                    </span>
                  </TableCell>
                  <TableCell className="px-6 py-4 text-center max-w-[250px]">
                    <span className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                      {u.aliases || "-"}
                    </span>
                  </TableCell>
                  <TableCell className="px-6 py-4 text-center">
                    <div className="flex gap-1 justify-center">
                      {/* Edit Button */}
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onEdit(u)}
                        className="text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors p-2 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-lg"
                      >
                        <Pencil className="w-5 h-5" />
                      </Button>

                      {/* Delete Button */}
                      <DeleteConfirm
                        onConfirm={() => onDelete(u.id)}
                        title="حذف مهارت؟"
                        description={`آیا از حذف مهارت "${u.title}" اطمینان دارید؟`}
                      >
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors p-2 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg"
                        >
                          <Trash2 className="w-5 h-5" />
                        </Button>
                      </DeleteConfirm>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
