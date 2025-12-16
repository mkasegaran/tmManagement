"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import DialogForm from "@/src/components/ui/DialogForm";
import FormField from "@/src/components/ui/FormField";
import DropdownField from "@/src/components/ui/DropdownField";
import { Button } from "@/src/components/ui/button";
import { IoMdAdd } from "react-icons/io";
import { IoSearch } from "react-icons/io5";
import { useFilterButton } from "@/src/hooks/useFilter";
import SearchForm from "@/src/app/skills/SearchForm";
import { useSkills } from "@/src/hooks/useSkills";
import SkillTable from "@/src/components/common/SkillTable";
import { Skill } from "@/src/types/skill";
import { SkillCategories } from "../components/TemplateUtility";
import PaginationControls from "@/src/components/ui/PaginationControls";

export default function SkillsPage() {
  const {
    skills,
    addSkill,
    editSkill,
    removeSkill,
    pagination,
    nextPage,
    prevPage,
    goToPage,
  } = useSkills();

  const {
    filtered,
    query,
    setQuery,
    search,
    resetSearch,
    openSearch,
    setOpenSearch,
  } = useFilterButton<Skill>(skills, ["title", "aliases", "category"]);

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Skill | null>(null);

  const defaultValues = {
    title: "",
    aliases: "",
    category: null,
  };

  const {
    register,
    handleSubmit,
    reset,
    control,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues,
  });

  useEffect(() => {
    resetSearch();
  }, [skills]);

  const onSubmit = async (data: any) => {
    const success = editing
      ? await editSkill({ ...editing, ...data })
      : await addSkill(data);

    if (success) {
      reset(defaultValues);
      setEditing(null);
      setOpen(false);
      resetSearch();
    }
  };

  const handleSaveAndNew = async (data: any) => {
    const success = await addSkill(data);
    if (success) {
      reset(defaultValues);
      setEditing(null);
      resetSearch();
    }
  };

  const startEdit = (skill: Skill) => {
    setEditing(skill);
    setOpen(true);
    setValue("title", skill.title);
    setValue("aliases", skill.aliases);
    setValue("category", skill.category);
  };

  return (
    <div className="h-screen overflow-hidden flex flex-col bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="h-20 bg-white/80 dark:bg-gray-800/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-700 flex items-center justify-between px-8 shrink-0 sticky top-0 z-10">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-black text-gray-800 dark:text-white tracking-tight">
              بانک مهارت‌ها
            </h2>
            <span className="bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 text-[11px] font-bold px-2.5 py-1 rounded-full border border-emerald-100/50 dark:border-emerald-800/50">
              {Array.isArray(filtered) ? filtered.length : 0} مهارت ثبت شده
            </span>
          </div>
          <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">
            مدیریت تخصص‌ها، تحلیل کمبودها (Skill Gap) و توزیع دانش
          </p>
        </div>

        <div className="flex gap-2">
          <Button
            onClick={() => setOpen(true)}
            className="group bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-[0_4px_12px_rgba(79,70,229,0.3)] hover:shadow-[0_6px_16px_rgba(79,70,229,0.4)] flex items-center gap-2 transition-all transform hover:-translate-y-0.5"
          >
            <IoMdAdd className="w-5 h-5 transition-transform group-hover:rotate-90" />
            <span>مهارت جدید</span>
          </Button>

          <Button
            variant={openSearch ? "secondary" : "outline"}
            size="icon"
            onClick={() => setOpenSearch(!openSearch)}
            className="rounded-xl"
          >
            <IoSearch className="w-5 h-5" />
          </Button>
        </div>
      </header>

      {/* Content Area */}
      <div className="flex-1 overflow-hidden flex flex-col px-8 py-6">
        {/* Search */}
        <SearchForm
          open={openSearch}
          onOpenChange={setOpenSearch}
          query={query}
          setQuery={setQuery}
          onSearch={search}
          onReset={resetSearch}
        />

        {/* Table Container */}
        <div className="flex-1 overflow-auto custom-scrollbar">
          <SkillTable
            skills={Array.isArray(filtered) ? filtered : []}
            onEdit={startEdit}
            onDelete={removeSkill}
          />
        </div>

        {/* Pagination */}
        <PaginationControls
          pageIndex={pagination.pageIndex}
          totalPages={pagination.totalPages}
          hasNextPage={pagination.hasNextPage}
          hasPreviousPage={pagination.hasPreviousPage}
          onPrev={prevPage}
          onNext={nextPage}
          onGoPage={goToPage}
        />
      </div>

      {/* ADD / EDIT MODAL */}
      <DialogForm
        open={open}
        onOpenChange={(v) => setOpen(v)}
        title={editing ? "ویرایش مهارت" : "افزودن مهارت"}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <DropdownField
            name="category"
            label="دسته‌بندی"
            control={control}
            required="دسته‌بندی الزامی است"
            error={errors?.category?.message}
            options={SkillCategories}
          />

          <FormField
            label="عنوان"
            register={register("title", { required: "عنوان الزامی است" })}
            error={errors?.title?.message}
          />
        </div>

        <FormField
          label="توضیحات"
          textarea
          rows={5}
          register={register("aliases", { required: "توضیحات الزامی است" })}
          error={errors?.aliases?.message}
        />

        <div className="flex flex-row-reverse gap-2 mt-4">
          <Button variant="default" onClick={handleSubmit(onSubmit)}>
            {editing ? "بروزرسانی" : "ایجاد"}
          </Button>

          {!editing && (
            <Button variant="default" onClick={handleSubmit(handleSaveAndNew)}>
              ایجاد و جدید
            </Button>
          )}
        </div>
      </DialogForm>
    </div>
  );
}
