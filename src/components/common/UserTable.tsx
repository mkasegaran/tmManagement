"use client";

import { User } from "@/src/types/user";
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
  TableHead,
  TableHeader,
} from "../ui/table";
import { Button } from "../ui/button";
import DeleteConfirm from "../ui/DeleteConfirm";
import { getDegreeLabel } from "@/src/app/components/TemplateUtility";
import { Pencil, Trash2, Sparkles, Eye } from "lucide-react";
import ProfileImage from "../ui/ProfileImage";

interface UserTableProps {
  users?: User[];
  onEdit: (user: User) => void;
  onDelete: (id: number) => void;
  onSkillUsers: (userId: number) => void;
  onView: (user: User) => void;
}

export default function UserTable({
  users = [],
  onEdit,
  onDelete,
  onSkillUsers,
  onView,
}: UserTableProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden">
      <div className="overflow-x-auto custom-scrollbar">
        <Table className="w-full text-center border-collapse min-w-[800px]">
          <TableHeader>
            <TableRow className="bg-gray-50/80 dark:bg-gray-900/50 border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50/80 dark:hover:bg-gray-900/50">
              <TableHead className="px-6 py-5 text-center font-medium text-xs uppercase tracking-wider text-gray-400 dark:text-gray-500">
                کاربر
              </TableHead>
              <TableHead className="px-6 py-5 text-center font-medium text-xs uppercase tracking-wider text-gray-400 dark:text-gray-500">
                ایمیل
              </TableHead>
              <TableHead className="px-6 py-5 text-center font-medium text-xs uppercase tracking-wider text-gray-400 dark:text-gray-500">
                مدرک تحصیلی
              </TableHead>
              <TableHead className="px-6 py-5 text-center font-medium text-xs uppercase tracking-wider text-gray-400 dark:text-gray-500">
                مهارت‌ها
              </TableHead>
              <TableHead className="px-6 py-5 text-center font-medium text-xs uppercase tracking-wider text-gray-400 dark:text-gray-500">
                عملیات
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody className="divide-y divide-gray-50 dark:divide-gray-700/50">
            {users.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="text-center py-12 text-gray-400 dark:text-gray-500"
                >
                  <div className="flex flex-col items-center gap-2">
                    <Sparkles className="w-12 h-12 opacity-30" />
                    <span>هیچ کاربری یافت نشد</span>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              users.map((u: User) => (
                <TableRow
                  key={u.id}
                  className="group hover:bg-indigo-50/30 dark:hover:bg-indigo-900/10 transition-colors duration-200"
                >
                  <TableCell className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center gap-4">
                      <ProfileImage
                        src={
                          u.userInfo?.profileImage ||
                          u.userInfo?.fileInfo?.downloadUrl
                        }
                        alt={`${u.userInfo?.firstName} ${u.userInfo?.lastName}`}
                        size="md"
                        bordered
                        fallbackInitials={
                          u.userInfo?.firstName && u.userInfo?.lastName
                            ? `${u.userInfo.firstName[0]}${u.userInfo.lastName[0]}`
                            : undefined
                        }
                      />
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-gray-800 dark:text-gray-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                          {u.userInfo?.firstName} {u.userInfo?.lastName}
                        </span>
                        <span className="text-[10px] text-gray-400 dark:text-gray-500 mt-0.5">
                          @{u.userName}
                        </span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="px-6 py-4 text-center">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {u.userInfo?.email || "-"}
                    </span>
                  </TableCell>
                  <TableCell className="px-6 py-4 text-center">
                    <span className="px-2.5 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-[11px] font-bold border border-gray-200 dark:border-gray-600">
                      {getDegreeLabel(u.userInfo?.degree) || "-"}
                    </span>
                  </TableCell>
                  <TableCell className="px-6 py-4 text-center">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onSkillUsers(u.id)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 border border-purple-100 dark:border-purple-800 hover:bg-purple-100 dark:hover:bg-purple-900/50"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      مهارت‌ها
                    </Button>
                  </TableCell>
                  <TableCell className="px-6 py-4 text-center">
                    <div className="flex gap-1 justify-center">
                      {/* View Button */}
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onView(u)}
                        className="text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors p-2 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg"
                      >
                        <Eye className="w-5 h-5" />
                      </Button>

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
                        title="حذف کاربر؟"
                        description={`آیا از حذف ${u.userInfo?.firstName} ${u.userInfo?.lastName} اطمینان دارید؟`}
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
