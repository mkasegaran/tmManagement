"use client";

import { useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { useSprints } from "@/src/hooks/useSprints";
import DialogForm from "@/src/components/ui/DialogForm";
import FormField from "@/src/components/ui/FormField";
import SearchForm from "@/src/app/skills/SearchForm";
import { useFilterButton } from "@/src/hooks/useFilter";
import { Button } from "@/src/components/ui/button";
import { IoMdAdd } from "react-icons/io";
import { IoSearch } from "react-icons/io5";
import { Sprint, sprintDurationOptions } from "@/src/types/sprint";
import { SimpleUser } from "@/src/types/project";
import SprintTable from "@/src/components/common/SprintTable";
import DropdownField from "@/src/components/ui/DropdownField";
import PaginationControls from "@/src/components/ui/PaginationControls";
import ViewSprint from "./components/ViewSprint";
import { getAllUsers } from "@/src/services/userService";
import { getAllProjects } from "@/src/services/projectService";
import {
  startSprint,
  completeSprint,
  cancelSprint,
  changeSprintGoal,
} from "@/src/services/sprintService";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/src/components/ui/dialog";
import { Input } from "@/src/components/ui/input";
import { Textarea } from "@/src/components/ui/textarea";
import { toast } from "sonner";

// SHADCN BREADCRUMB
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
  BreadcrumbPage,
} from "@/src/components/ui/breadcrumb";

export default function SprintsPage() {
  const {
    sprints,
    addSprint,
    editSprint,
    removeSprint,
    pagination,
    nextPage,
    prevPage,
    goToPage,
  } = useSprints();

  const { filtered, query, setQuery, search, resetSearch } =
    useFilterButton<Sprint>(sprints, ["title", "projectName"]);

  const [open, setOpen] = useState(false);
  const [openSearch, setOpenSearch] = useState(false);
  const [editing, setEditing] = useState<Sprint | null>(null);
  const [viewSprint, setViewSprint] = useState<Sprint | null>(null);
  const [openView, setOpenView] = useState(false);

  // Dropdown data
  const [users, setUsers] = useState<SimpleUser[]>([]);
  const [projects, setProjects] = useState<{ id: number; title: string }[]>([]);

  // Sprint action modals
  const [actionSprint, setActionSprint] = useState<Sprint | null>(null);
  const [openStartModal, setOpenStartModal] = useState(false);
  const [openCompleteModal, setOpenCompleteModal] = useState(false);
  const [openCancelModal, setOpenCancelModal] = useState(false);
  const [openGoalModal, setOpenGoalModal] = useState(false);

  // Sprint action form values
  const [capacityHours, setCapacityHours] = useState<number>(0);
  const [achievedVelocity, setAchievedVelocity] = useState<number>(0);
  const [capacityHoursUsed, setCapacityHoursUsed] = useState<number>(0);
  const [cancelReason, setCancelReason] = useState<string>("");
  const [newGoal, setNewGoal] = useState<string>("");

  const {
    register,
    handleSubmit,
    control,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      title: "",
      goal: "",
      projectId: 0,
      sprintManagerUserId: 0,
      sprintDurationWeeks: 2,
    },
  });

  // Load users and projects for dropdowns
  useEffect(() => {
    const loadDropdownData = async () => {
      try {
        const [usersData, projectsData] = await Promise.all([
          getAllUsers(),
          getAllProjects(),
        ]);
        setUsers(usersData);
        setProjects(projectsData);
      } catch (error) {
        console.error("Failed to load dropdown data:", error);
      }
    };
    loadDropdownData();
  }, []);

  useEffect(() => {
    resetSearch();
  }, [sprints]);

  // Convert users to dropdown options
  const userOptions = users.map((u) => ({
    value: u.id,
    label: u.userName,
  }));

  // Convert projects to dropdown options
  const projectOptions = projects.map((p) => ({
    value: p.id,
    label: p.title,
  }));

  // SUBMIT
  const onSubmit = async (data: any) => {
    const payload = {
      ...data,
      projectId: Number(data.projectId),
      sprintManagerUserId: Number(data.sprintManagerUserId),
      sprintDurationWeeks: Number(data.sprintDurationWeeks),
    };

    const success = editing
      ? await editSprint({ ...editing, ...payload })
      : await addSprint(payload);

    if (success) {
      if (editing) setEditing(null);
      setOpen(false);
      reset();
      resetSearch();
    }
  };

  const handleSaveAndNew = async (data: any) => {
    const payload = {
      ...data,
      projectId: Number(data.projectId),
      sprintManagerUserId: Number(data.sprintManagerUserId),
      sprintDurationWeeks: Number(data.sprintDurationWeeks),
    };

    const success = await addSprint(payload);
    if (success) {
      reset({
        title: "",
        goal: "",
        projectId: 0,
        sprintManagerUserId: 0,
        sprintDurationWeeks: 2,
      });
      setEditing(null);
      resetSearch();
    }
  };

  const startEdit = (s: Sprint) => {
    setEditing(s);
    setOpen(true);
    setValue("title", s.title);
    setValue("goal", s.goal || "");
    setValue("projectId", s.projectId);
    setValue("sprintManagerUserId", s.sprintManagerUserId);
    setValue("sprintDurationWeeks", s.sprintDurationWeeks);
  };

  // Sprint Action Handlers
  const handleStartSprint = async () => {
    if (!actionSprint) return;
    try {
      await startSprint(actionSprint.id, capacityHours);
      toast.success("اسپرینت با موفقیت شروع شد");
      setOpenStartModal(false);
      setCapacityHours(0);
      goToPage(pagination.pageIndex); // Refresh
    } catch (error) {
      toast.error("خطا در شروع اسپرینت");
    }
  };

  const handleCompleteSprint = async () => {
    if (!actionSprint) return;
    try {
      await completeSprint(
        actionSprint.id,
        achievedVelocity,
        capacityHoursUsed
      );
      toast.success("اسپرینت با موفقیت تکمیل شد");
      setOpenCompleteModal(false);
      setAchievedVelocity(0);
      setCapacityHoursUsed(0);
      goToPage(pagination.pageIndex); // Refresh
    } catch (error) {
      toast.error("خطا در تکمیل اسپرینت");
    }
  };

  const handleCancelSprint = async () => {
    if (!actionSprint) return;
    try {
      await cancelSprint(actionSprint.id, cancelReason);
      toast.success("اسپرینت لغو شد");
      setOpenCancelModal(false);
      setCancelReason("");
      goToPage(pagination.pageIndex); // Refresh
    } catch (error) {
      toast.error("خطا در لغو اسپرینت");
    }
  };

  const handleChangeGoal = async () => {
    if (!actionSprint) return;
    try {
      await changeSprintGoal(actionSprint.id, newGoal);
      toast.success("هدف اسپرینت تغییر کرد");
      setOpenGoalModal(false);
      setNewGoal("");
      goToPage(pagination.pageIndex); // Refresh
    } catch (error) {
      toast.error("خطا در تغییر هدف اسپرینت");
    }
  };

  return (
    <div className="h-screen overflow-hidden flex flex-col bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="h-20 bg-white/80 dark:bg-gray-800/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-700 flex items-center justify-between px-8 shrink-0 sticky top-0 z-10">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-black text-gray-800 dark:text-white tracking-tight">
              اسپرینت‌ها
            </h2>
            <span className="bg-orange-50 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 text-[11px] font-bold px-2.5 py-1 rounded-full border border-orange-100/50 dark:border-orange-800/50">
              {Array.isArray(filtered) ? filtered.length : 0} اسپرینت
            </span>
          </div>
          <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">
            برنامه‌ریزی، اجرا و پیگیری دوره‌های توسعه چابک
          </p>
        </div>

        <div className="flex gap-2">
          <Button
            onClick={() => setOpen(true)}
            className="group bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-[0_4px_12px_rgba(79,70,229,0.3)] hover:shadow-[0_6px_16px_rgba(79,70,229,0.4)] flex items-center gap-2 transition-all transform hover:-translate-y-0.5"
          >
            <IoMdAdd className="w-5 h-5 transition-transform group-hover:rotate-90" />
            <span>اسپرینت جدید</span>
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
          <SprintTable
            sprints={Array.isArray(filtered) ? filtered : []}
            onEdit={startEdit}
            onDelete={removeSprint}
            onView={(s) => {
              setViewSprint(s);
              setOpenView(true);
            }}
            onStart={(s) => {
              setActionSprint(s);
              setOpenStartModal(true);
            }}
            onComplete={(s) => {
              setActionSprint(s);
              setOpenCompleteModal(true);
            }}
            onCancel={(s) => {
              setActionSprint(s);
              setOpenCancelModal(true);
            }}
            onChangeGoal={(s) => {
              setActionSprint(s);
              setNewGoal(s.goal || "");
              setOpenGoalModal(true);
            }}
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

      {viewSprint && (
        <ViewSprint
          sprint={viewSprint}
          open={openView}
          onOpenChange={setOpenView}
        />
      )}

      {/* FORM */}
      <DialogForm
        open={open}
        onOpenChange={(v: any) => {
          setOpen(v);
          if (!v) {
            setEditing(null);
            reset();
          }
        }}
        title={editing ? "ویرایش اسپرینت" : "ایجاد اسپرینت"}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            label="عنوان"
            register={register("title", {
              required: "عنوان اسپرینت الزامی است",
            })}
            error={errors?.title?.message}
          />

          <DropdownField
            name="projectId"
            control={control}
            label="پروژه"
            options={projectOptions}
            required="انتخاب پروژه الزامی است"
            error={errors?.projectId?.message}
          />

          <DropdownField
            name="sprintManagerUserId"
            control={control}
            label="مدیر اسپرینت"
            options={userOptions}
            required="انتخاب مدیر اسپرینت الزامی است"
            error={errors?.sprintManagerUserId?.message}
          />

          <DropdownField
            name="sprintDurationWeeks"
            control={control}
            label="مدت اسپرینت"
            options={sprintDurationOptions}
            required="مدت اسپرینت الزامی است"
            error={errors?.sprintDurationWeeks?.message}
          />

          <div className="col-span-2">
            <FormField
              label="هدف"
              register={register("goal")}
              error={errors?.goal?.message}
              textarea
              rows={3}
            />
          </div>
        </div>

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

      {/* START SPRINT MODAL */}
      <Dialog open={openStartModal} onOpenChange={setOpenStartModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>شروع اسپرینت</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <p className="text-sm text-muted-foreground">
              اسپرینت: {actionSprint?.title}
            </p>
            <div>
              <label className="text-sm font-medium">ظرفیت ساعتی</label>
              <Input
                type="number"
                value={capacityHours}
                onChange={(e) => setCapacityHours(Number(e.target.value))}
                placeholder="ظرفیت ساعتی تیم"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setOpenStartModal(false)}>
              انصراف
            </Button>
            <Button onClick={handleStartSprint}>شروع</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* COMPLETE SPRINT MODAL */}
      <Dialog open={openCompleteModal} onOpenChange={setOpenCompleteModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>تکمیل اسپرینت</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <p className="text-sm text-muted-foreground">
              اسپرینت: {actionSprint?.title}
            </p>
            <div>
              <label className="text-sm font-medium">سرعت کسب شده</label>
              <Input
                type="number"
                value={achievedVelocity}
                onChange={(e) => setAchievedVelocity(Number(e.target.value))}
                placeholder="سرعت کسب شده"
              />
            </div>
            <div>
              <label className="text-sm font-medium">ساعات استفاده شده</label>
              <Input
                type="number"
                value={capacityHoursUsed}
                onChange={(e) => setCapacityHoursUsed(Number(e.target.value))}
                placeholder="ساعات ظرفیت استفاده شده"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button
              variant="outline"
              onClick={() => setOpenCompleteModal(false)}
            >
              انصراف
            </Button>
            <Button onClick={handleCompleteSprint}>تکمیل</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* CANCEL SPRINT MODAL */}
      <Dialog open={openCancelModal} onOpenChange={setOpenCancelModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>لغو اسپرینت</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <p className="text-sm text-muted-foreground">
              اسپرینت: {actionSprint?.title}
            </p>
            <div>
              <label className="text-sm font-medium">دلیل لغو</label>
              <Textarea
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                placeholder="دلیل لغو اسپرینت را وارد کنید"
                rows={3}
              />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setOpenCancelModal(false)}>
              انصراف
            </Button>
            <Button variant="destructive" onClick={handleCancelSprint}>
              لغو اسپرینت
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* CHANGE GOAL MODAL */}
      <Dialog open={openGoalModal} onOpenChange={setOpenGoalModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>تغییر هدف اسپرینت</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <p className="text-sm text-muted-foreground">
              اسپرینت: {actionSprint?.title}
            </p>
            <div>
              <label className="text-sm font-medium">هدف جدید</label>
              <Textarea
                value={newGoal}
                onChange={(e) => setNewGoal(e.target.value)}
                placeholder="هدف جدید اسپرینت را وارد کنید"
                rows={3}
              />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setOpenGoalModal(false)}>
              انصراف
            </Button>
            <Button onClick={handleChangeGoal}>ذخیره</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
