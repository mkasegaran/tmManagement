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
  ProjectRequiredSkill,
  SkillLevelType,
  skillLevelOptions,
  getSkillLevelLabel,
} from "@/src/types/project";
import { getAllSkills, SkillListItem } from "@/src/services/skillService";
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

interface ProjectRequiredSkillsModalProps {
  project: Project | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSaveSkills: (
    projectId: number,
    skills: { skillId: number; requiredLevel: SkillLevelType }[]
  ) => Promise<boolean>;
}

export default function ProjectRequiredSkillsModal({
  project,
  open,
  onOpenChange,
  onSaveSkills,
}: ProjectRequiredSkillsModalProps) {
  const { lang } = useLang();
  const isRtl = lang === "fa";

  const [allSkills, setAllSkills] = useState<SkillListItem[]>([]);
  const [localSkills, setLocalSkills] = useState<ProjectRequiredSkill[]>([]);
  const [selectedSkillId, setSelectedSkillId] = useState<string>("");
  const [selectedLevel, setSelectedLevel] = useState<string>("");
  const [isSaving, setIsSaving] = useState(false);

  const [skillsToAdd, setSkillsToAdd] = useState<
    { skillId: number; requiredLevel: SkillLevelType }[]
  >([]);

  useEffect(() => {
    if (open && project?.projectRequiredSkills) {
      setLocalSkills(project.projectRequiredSkills);
      setSkillsToAdd([]);
    } else if (open) {
      setLocalSkills([]);
      setSkillsToAdd([]);
    }
  }, [open, project?.projectRequiredSkills]);

  useEffect(() => {
    if (open) {
      loadSkills();
    }
  }, [open]);

  const loadSkills = async () => {
    try {
      const skills = await getAllSkills();
      setAllSkills(skills);
    } catch (error) {
      console.error("Failed to load skills:", error);
    }
  };

  // Filter by title (not skillId) - skillId can be duplicate but title cannot
  const availableSkills = allSkills.filter(
    (skill) =>
      !localSkills.some(
        (s) => s.skillName?.toLowerCase() === skill.title.toLowerCase()
      )
  );

  const handleAddSkill = () => {
    if (!project || !selectedSkillId || !selectedLevel) return;

    const skillId = parseInt(selectedSkillId);
    const requiredLevel = parseInt(selectedLevel) as SkillLevelType;

    const addedSkill = allSkills.find((s) => s.id === skillId);
    if (addedSkill) {
      // Check if skill title already exists (case-insensitive)
      const existsByTitle = localSkills.some(
        (s) => s.skillName?.toLowerCase() === addedSkill.title.toLowerCase()
      );

      if (existsByTitle) {
        // Skill title already exists, don't add
        setSelectedSkillId("");
        setSelectedLevel("");
        return;
      }

      const newSkill: ProjectRequiredSkill = {
        id: Date.now(),
        skillId: skillId,
        skillName: addedSkill.title,
        requiredLevel: requiredLevel,
      };
      setLocalSkills((prev) => [...prev, newSkill]);
      setSkillsToAdd((prev) => [...prev, { skillId, requiredLevel }]);
    }

    setSelectedSkillId("");
    setSelectedLevel("");
  };

  // Remove by unique id (not skillId, since skillId can be duplicated)
  const handleRemoveSkill = (id: number, skillName: string) => {
    setLocalSkills((prev) => prev.filter((s) => s.id !== id));
    // Remove from skillsToAdd by matching skillName
    setSkillsToAdd((prev) => {
      const skill = localSkills.find((s) => s.id === id);
      if (skill) {
        // Find and remove only one matching entry
        const index = prev.findIndex((s) => s.skillId === skill.skillId);
        if (index !== -1) {
          const newArray = [...prev];
          newArray.splice(index, 1);
          return newArray;
        }
      }
      return prev;
    });
  };

  const handleSave = async () => {
    if (!project) return;

    if (skillsToAdd.length === 0) {
      onOpenChange(false);
      return;
    }

    setIsSaving(true);
    const success = await onSaveSkills(project.id, skillsToAdd);

    if (success) {
      onOpenChange(false);
    }
    setIsSaving(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-w-2xl rounded-2xl bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700"
        dir={isRtl ? "rtl" : "ltr"}
      >
        <DialogHeader>
          <DialogTitle className="text-lg font-bold text-gray-900 dark:text-gray-100">
            افزودن لیست مهارت‌های مورد نیاز برای پروژه - {project?.title}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Add Skill Section */}
          <div className="flex gap-3 items-end flex-wrap">
            <div className="flex-1 min-w-[180px]">
              <label className="text-xs font-medium text-gray-600 dark:text-gray-400 block mb-2">
                مهارت
              </label>
              <Select
                value={selectedSkillId}
                onValueChange={setSelectedSkillId}
                dir={isRtl ? "rtl" : "ltr"}
              >
                <SelectTrigger className="w-full rounded-xl border-gray-300 dark:border-gray-600 bg-gray-50/50 dark:bg-gray-900/50 focus:ring-2 focus:ring-indigo-500">
                  <SelectValue placeholder="انتخاب مهارت" />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  {availableSkills.map((skill) => (
                    <SelectItem key={skill.id} value={String(skill.id)}>
                      {skill.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex-1 min-w-[180px]">
              <label className="text-xs font-medium text-gray-600 dark:text-gray-400 block mb-2">
                سطح مورد نیاز
              </label>
              <Select
                value={selectedLevel}
                onValueChange={setSelectedLevel}
                dir={isRtl ? "rtl" : "ltr"}
              >
                <SelectTrigger className="w-full rounded-xl border-gray-300 dark:border-gray-600 bg-gray-50/50 dark:bg-gray-900/50 focus:ring-2 focus:ring-indigo-500">
                  <SelectValue placeholder="انتخاب سطح" />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  {skillLevelOptions.map((level) => (
                    <SelectItem key={level.value} value={String(level.value)}>
                      {level.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button
              onClick={handleAddSkill}
              disabled={!selectedSkillId || !selectedLevel}
              size="icon"
              className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-[0_4px_12px_rgba(79,70,229,0.3)] hover:shadow-[0_6px_16px_rgba(79,70,229,0.4)] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <Plus className="h-5 w-5" />
            </Button>
          </div>

          {/* Skills List */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3">
              مهارت‌های انتخاب شده ({localSkills.length})
            </h4>

            {localSkills.length === 0 ? (
              <div className="text-center text-gray-500 dark:text-gray-400 py-12 border border-dashed border-gray-300 dark:border-gray-600 rounded-xl bg-gray-50/30 dark:bg-gray-800/30">
                هنوز مهارتی اضافه نشده است
              </div>
            ) : (
              <div className="border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden bg-white dark:bg-gray-800/50">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-gray-50 dark:bg-gray-800">
                      <TableHead className="text-gray-900 dark:text-gray-100 font-semibold">
                        مهارت
                      </TableHead>
                      <TableHead className="text-gray-900 dark:text-gray-100 font-semibold">
                        سطح مورد نیاز
                      </TableHead>
                      <TableHead className="text-center w-20 text-gray-900 dark:text-gray-100 font-semibold">
                        عملیات
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {localSkills.map((skill) => (
                      <TableRow
                        key={skill.id}
                        className="hover:bg-gray-50/50 dark:hover:bg-gray-700/30 transition-colors"
                      >
                        <TableCell className="font-medium text-gray-900 dark:text-gray-100">
                          {skill.skillName ||
                            allSkills.find((s) => s.id === skill.skillId)
                              ?.title}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="secondary"
                            className="rounded-lg bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800"
                          >
                            {getSkillLevelLabel(skill.requiredLevel)}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-center">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() =>
                              handleRemoveSkill(skill.id, skill.skillName || "")
                            }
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
