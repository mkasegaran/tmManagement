"use client";

import { useState, useEffect } from "react";
import DialogForm from "@/src/components/ui/DialogForm";
import FormField from "@/src/components/ui/FormField";
import { Button } from "@/src/components/ui/button";
import { BoardType } from "@/src/types/board";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  projectId: number;
  createBoard: (data: {
    projectId: number;
    name: string;
    type: BoardType;
  }) => Promise<any>;
  onCreated?: (board: any) => void;
  initialName?: string | null;
  initialType?: BoardType | null;
}

export default function CreateBoardDialog({
  open,
  onOpenChange,
  projectId,
  createBoard,
  onCreated,
  initialName = null,
  initialType = null,
}: Props) {
  const [name, setName] = useState(initialName ?? "");
  const [type, setType] = useState<BoardType>(initialType ?? BoardType.Scrum);
  const [submitting, setSubmitting] = useState(false);

  // Update name if initialName changes (for example via URL param)
  useEffect(() => {
    if (initialName) setName(initialName);
  }, [initialName]);

  useEffect(() => {
    if (initialType != null) setType(initialType);
  }, [initialType]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSubmitting(true);
    try {
      const newBoard = await createBoard({
        projectId,
        name: name.trim(),
        type,
      });
      onOpenChange(false);
      setName("");
      setType(initialType ?? BoardType.Scrum);
      onCreated?.(newBoard);
    } catch (err) {
      // error handled by hook via toast
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <DialogForm open={open} onOpenChange={onOpenChange} title="ایجاد برد جدید">
      <form onSubmit={handleSubmit} className="grid gap-4">
        <FormField
          label="نام برد"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <div className="grid grid-cols-2 gap-3 items-end">
          <div>
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              نوع
            </label>
            <select
              value={type}
              onChange={(e) => setType(Number(e.target.value) as BoardType)}
              className="mt-2 w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50 px-3 py-2"
            >
              <option value={BoardType.Kanban}>کانبان</option>
              <option value={BoardType.Scrum}>اسکرام</option>
            </select>
          </div>

          <div className="text-left">
            <Button type="submit" className="w-full" disabled={submitting}>
              {submitting ? "در حال ایجاد..." : "ایجاد برد"}
            </Button>
          </div>
        </div>
      </form>
    </DialogForm>
  );
}
