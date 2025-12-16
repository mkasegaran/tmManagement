"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/src/components/ui/dialog";
import { Button } from "@/src/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/components/ui/select";
import {
  Project,
  ProjectMember,
  ProjectRoleType,
  SimpleUser,
  projectRoleOptions,
  getRoleLabel,
} from "@/src/types/project";
import { getAllUsers } from "@/src/services/userService";
import { Trash2, Plus } from "lucide-react";
import { Badge } from "@/src/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/src/components/ui/table";
import { useLang } from "@/src/providers/LanguageProvider";

interface ProjectMembersModalProps {
  project: Project | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSaveMembers: (
    projectId: number,
    toAdd: { userId: number; role: ProjectRoleType }[],
    toRemove: number[]
  ) => Promise<boolean>;
}

export default function ProjectMembersModal({
  project,
  open,
  onOpenChange,
  onSaveMembers,
}: ProjectMembersModalProps) {
  const { lang } = useLang();
  const isRtl = lang === "fa";

  const [allUsers, setAllUsers] = useState<SimpleUser[]>([]);
  const [localMembers, setLocalMembers] = useState<ProjectMember[]>([]);
  const [selectedUserId, setSelectedUserId] = useState<string>("");
  const [selectedRole, setSelectedRole] = useState<string>("");
  const [isSaving, setIsSaving] = useState(false);

  const [membersToAdd, setMembersToAdd] = useState<
    { userId: number; role: ProjectRoleType }[]
  >([]);
  const [membersToRemove, setMembersToRemove] = useState<number[]>([]);

  useEffect(() => {
    if (open && project?.projectMembers) {
      setLocalMembers(project.projectMembers);
      setMembersToAdd([]);
      setMembersToRemove([]);
    }
  }, [open, project?.projectMembers]);

  useEffect(() => {
    if (open) {
      loadUsers();
    }
  }, [open]);

  const loadUsers = async () => {
    try {
      const users = await getAllUsers();
      setAllUsers(users);
    } catch (error) {
      console.error("Failed to load users:", error);
    }
  };

  const availableUsers = allUsers.filter(
    (user) => !localMembers.some((member) => member.userId === user.id)
  );

  const handleAddMember = () => {
    if (!project || !selectedUserId || !selectedRole) return;

    const userId = parseInt(selectedUserId);
    const role = parseInt(selectedRole) as ProjectRoleType;

    const addedUser = allUsers.find((u) => u.id === userId);
    if (addedUser) {
      const newMember: ProjectMember = {
        id: Date.now(),
        userId: userId,
        userName: addedUser.userName,
        role: role,
      };
      setLocalMembers((prev) => [...prev, newMember]);
      setMembersToAdd((prev) => [...prev, { userId, role }]);
      setMembersToRemove((prev) => prev.filter((id) => id !== userId));
    }

    setSelectedUserId("");
    setSelectedRole("");
  };

  const handleRemoveMember = (userId: number) => {
    setLocalMembers((prev) => prev.filter((m) => m.userId !== userId));

    const wasNewlyAdded = membersToAdd.some((m) => m.userId === userId);

    if (wasNewlyAdded) {
      setMembersToAdd((prev) => prev.filter((m) => m.userId !== userId));
    } else {
      setMembersToRemove((prev) => [...prev, userId]);
    }
  };

  const handleSave = async () => {
    if (!project) return;

    if (membersToAdd.length === 0 && membersToRemove.length === 0) {
      onOpenChange(false);
      return;
    }

    setIsSaving(true);
    const success = await onSaveMembers(
      project.id,
      membersToAdd,
      membersToRemove
    );

    if (success) {
      onOpenChange(false);
    }
    setIsSaving(false);
  };

  const members = localMembers;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-w-2xl rounded-2xl bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700"
        dir={isRtl ? "rtl" : "ltr"}
      >
        <DialogHeader>
          <DialogTitle className="text-lg font-bold text-gray-900 dark:text-gray-100">
            مدیریت اعضای پروژه - {project?.title}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Add Member Section */}
          <div className="flex gap-3 items-end flex-wrap">
            <div className="flex-1 min-w-[180px]">
              <label className="text-xs font-medium text-gray-600 dark:text-gray-400 block mb-2">
                کاربر
              </label>
              <Select
                value={selectedUserId}
                onValueChange={setSelectedUserId}
                dir={isRtl ? "rtl" : "ltr"}
              >
                <SelectTrigger className="w-full rounded-xl border-gray-300 dark:border-gray-600 bg-gray-50/50 dark:bg-gray-900/50 focus:ring-2 focus:ring-indigo-500">
                  <SelectValue placeholder="انتخاب کاربر" />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  {availableUsers.map((user) => (
                    <SelectItem key={user.id} value={String(user.id)}>
                      {user.userName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex-1 min-w-[180px]">
              <label className="text-xs font-medium text-gray-600 dark:text-gray-400 block mb-2">
                نقش
              </label>
              <Select
                value={selectedRole}
                onValueChange={setSelectedRole}
                dir={isRtl ? "rtl" : "ltr"}
              >
                <SelectTrigger className="w-full rounded-xl border-gray-300 dark:border-gray-600 bg-gray-50/50 dark:bg-gray-900/50 focus:ring-2 focus:ring-indigo-500">
                  <SelectValue placeholder="انتخاب نقش" />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  {projectRoleOptions.map((role) => (
                    <SelectItem key={role.value} value={String(role.value)}>
                      {role.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button
              onClick={handleAddMember}
              disabled={!selectedUserId || !selectedRole}
              size="icon"
              className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-[0_4px_12px_rgba(79,70,229,0.3)] hover:shadow-[0_6px_16px_rgba(79,70,229,0.4)] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <Plus className="h-5 w-5" />
            </Button>
          </div>

          {/* Members List */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3">
              اعضای فعلی ({members.length})
            </h4>

            {members.length === 0 ? (
              <div className="text-center text-gray-500 dark:text-gray-400 py-12 border border-dashed border-gray-300 dark:border-gray-600 rounded-xl bg-gray-50/30 dark:bg-gray-800/30">
                هنوز عضوی به این پروژه اضافه نشده است
              </div>
            ) : (
              <div className="border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden bg-white dark:bg-gray-800/50">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-gray-50 dark:bg-gray-800">
                      <TableHead className="text-gray-900 dark:text-gray-100 font-semibold">
                        نام کاربر
                      </TableHead>
                      <TableHead className="text-gray-900 dark:text-gray-100 font-semibold">
                        نقش
                      </TableHead>
                      <TableHead className="text-center w-20 text-gray-900 dark:text-gray-100 font-semibold">
                        عملیات
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {members.map((member) => (
                      <TableRow
                        key={member.id}
                        className="hover:bg-gray-50/50 dark:hover:bg-gray-700/30 transition-colors"
                      >
                        <TableCell className="font-medium text-gray-900 dark:text-gray-100">
                          {member.userName}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="secondary"
                            className="rounded-lg bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800"
                          >
                            {getRoleLabel(member.role)}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-center">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleRemoveMember(member.userId)}
                            className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-2 pt-4 border-t border-gray-200 dark:border-gray-700">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="rounded-xl border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800"
          >
            انصراف
          </Button>
          <Button
            onClick={handleSave}
            disabled={isSaving}
            className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-[0_2px_8px_rgba(79,70,229,0.25)] hover:shadow-[0_4px_12px_rgba(79,70,229,0.35)] disabled:opacity-50 transition-all"
          >
            {isSaving ? "در حال ذخیره..." : "ثبت نهایی"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
