"use client";

import { useState } from "react";
import DialogForm from "@/src/components/ui/DialogForm";
import FormField from "@/src/components/ui/FormField";
import { Button } from "@/src/components/ui/button";
import { CreateColumnDto, MappedState } from "@/src/types/board";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  boardId: number;
  columnsCount: number;
  createColumn: (data: CreateColumnDto) => Promise<any>;
  onCreated?: (column: any) => void;
}

export default function CreateColumnDialog({
  open,
  onOpenChange,
  boardId,
  columnsCount,
  createColumn,
  onCreated,
}: Props) {
  const [name, setName] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSubmitting(true);
    const payload: CreateColumnDto = {
      boardId,
      name: name.trim(),
      order: columnsCount + 1,
      mappedState: MappedState.Todo,
      maxTaskCount: 0,
      minTaskCount: 0,
      isDoneColumn: false,
    };

    try {
      const newCol = await createColumn(payload);
      onCreated?.(newCol);
      onOpenChange(false);
      setName("");
    } catch (err) {
      // handled via hook toasts
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <DialogForm open={open} onOpenChange={onOpenChange} title="ایجاد ستون جدید">
      <form onSubmit={handleSubmit} className="grid gap-4">
        <FormField
          label="نام ستون"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <div className="text-left">
          <Button type="submit" className="w-full" disabled={submitting}>
            {submitting ? "در حال ایجاد..." : "ایجاد ستون"}
          </Button>
        </div>
      </form>
    </DialogForm>
  );
}
