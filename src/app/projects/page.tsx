// "use client";

// import { useState, useEffect } from "react";
// import { useForm, Controller } from "react-hook-form";
// import { useProjects } from "@/src/hooks/useProjects";
// import DialogForm from "@/src/components/ui/DialogForm";
// import FormField from "@/src/components/ui/FormField";
// import SearchForm from "@/src/app/skills/SearchForm";
// import { useFilterButton } from "@/src/hooks/useFilter";
// import { Button } from "@/src/components/ui/button";
// import { IoMdAdd } from "react-icons/io";
// import { IoSearch } from "react-icons/io5";
// import {
//   Project,
//   priorityLevelOptions,
//   projectStatusOptions,
// } from "@/src/types/project";
// import ProjectTable from "@/src/components/common/ProjectTable";
// import DropdownField from "@/src/components/ui/DropdownField";
// import PersianDateTimePicker from "@/src/components/ui/PersianDateTimePicker";
// import PaginationControls from "@/src/components/ui/PaginationControls";
// import ViewProject from "./components/ViewProject";
// import ProjectMembersModal from "./components/ProjectMembersModal";
// import ProjectRequiredSkillsModal from "./components/ProjectRequiredSkillsModal";

// // SHADCN BREADCRUMB
// import {
//   Breadcrumb,
//   BreadcrumbItem,
//   BreadcrumbLink,
//   BreadcrumbList,
//   BreadcrumbSeparator,
//   BreadcrumbPage,
// } from "@/src/components/ui/breadcrumb";

// export default function ProjectsPage() {
//   const {
//     projects,
//     addProject,
//     editProject,
//     removeProject,
//     pagination,
//     nextPage,
//     prevPage,
//     goToPage,
//     doStartProject,
//     doChangeStartDate,
//     doFinishProject,
//     doSuspendProject,
//     doResumeProject,
//     doCancelProject,
//     doArchiveProject,
//     doChangeEndDate,
//     doSaveProjectMembers,
//     doSaveProjectRequiredSkills,
//   } = useProjects();

//   const { filtered, query, setQuery, search, resetSearch } =
//     useFilterButton<Project>(projects, ["title", "code", "employer"]);

//   const [open, setOpen] = useState(false);
//   const [openSearch, setOpenSearch] = useState(false);
//   const [editing, setEditing] = useState<Project | null>(null);
//   const [viewProject, setViewProject] = useState<Project | null>(null);
//   const [openView, setOpenView] = useState(false);
//   const [membersProject, setMembersProject] = useState<Project | null>(null);
//   const [openMembersModal, setOpenMembersModal] = useState(false);
//   const [skillsProject, setSkillsProject] = useState<Project | null>(null);
//   const [openSkillsModal, setOpenSkillsModal] = useState(false);

//   // Action modals state
//   const [actionProjectId, setActionProjectId] = useState<number | null>(null);
//   const [openDateModal, setOpenDateModal] = useState<
//     "startDate" | "endDate" | null
//   >(null);
//   const [openReasonModal, setOpenReasonModal] = useState<
//     "suspend" | "cancel" | null
//   >(null);
//   const [actionDate, setActionDate] = useState("");
//   const [actionReason, setActionReason] = useState("");

//   const {
//     register,
//     handleSubmit,
//     control,
//     watch,
//     reset,
//     setValue,
//     formState: { errors },
//   } = useForm({
//     mode: "onChange",
//     defaultValues: {
//       code: "",
//       title: "",
//       employer: "",
//       description: "",
//       priorityLevel: 1, // Low (first option)
//       status: 1, // Planning (first option)
//       startDate: "",
//       endDate: "",
//       isArchived: false,
//     },
//   });

//   useEffect(() => {
//     resetSearch();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [projects]);

//   // SUBMIT
//   const onSubmit = async (data: any) => {
//     const success = editing
//       ? await editProject({ ...editing, ...data })
//       : await addProject(data);

//     if (success) {
//       if (editing) setEditing(null);
//       setOpen(false);
//       reset();
//       resetSearch();
//     }
//   };

//   const handleSaveAndNew = async (data: any) => {
//     const success = await addProject(data);
//     if (success) {
//       reset({
//         code: "",
//         title: "",
//         employer: "",
//         description: "",
//         priorityLevel: 1, // Low (first option)
//         status: 1, // Planning (first option)
//         startDate: "",
//         endDate: "",
//         isArchived: false,
//       });
//       setEditing(null);
//       resetSearch();
//     }
//   };

//   const startEdit = (p: Project) => {
//     setEditing(p);
//     setOpen(true);
//     setValue("code", p.code);
//     setValue("title", p.title);
//     setValue("employer", p.employer);
//     setValue("description", p.description || "");
//     setValue("priorityLevel", p.priorityLevel);
//     setValue("status", p.status);
//     setValue("startDate", p.startDate || "");
//     setValue("endDate", p.endDate || "");
//     setValue("isArchived", p.isArchived);
//   };

//   return (
//     <div className="p-4">
//       {/* SHADCN BREADCRUMB */}
//       <div className="flex items-center justify-between mt-2 mb-6">
//         {/* Breadcrumb */}
//         <Breadcrumb>
//           <BreadcrumbList>
//             <BreadcrumbItem>
//               <BreadcrumbLink href="/">Dashboard</BreadcrumbLink>
//             </BreadcrumbItem>

//             <BreadcrumbSeparator />

//             <BreadcrumbItem>
//               <BreadcrumbPage>Projects</BreadcrumbPage>
//             </BreadcrumbItem>
//           </BreadcrumbList>
//         </Breadcrumb>

//         {/* Action Buttons */}
//         <div className="flex gap-2">
//           <Button variant="default" size="icon" onClick={() => setOpen(true)}>
//             <IoMdAdd />
//           </Button>

//           <Button
//             variant={openSearch ? "outline" : "default"}
//             size="icon"
//             onClick={() => setOpenSearch(!openSearch)}
//           >
//             <IoSearch />
//           </Button>
//         </div>
//       </div>

//       {/* SEARCH */}
//       <SearchForm
//         open={openSearch}
//         onOpenChange={setOpenSearch}
//         query={query}
//         setQuery={setQuery}
//         onSearch={search}
//         onReset={resetSearch}
//       />

//       {/* TABLE */}
//       <ProjectTable
//         projects={Array.isArray(filtered) ? filtered : []}
//         onEdit={startEdit}
//         onDelete={removeProject}
//         onView={(p) => {
//           setViewProject(p);
//           setOpenView(true);
//         }}
//         onManageMembers={(p) => {
//           setMembersProject(p);
//           setOpenMembersModal(true);
//         }}
//         onManageSkills={(p) => {
//           setSkillsProject(p);
//           setOpenSkillsModal(true);
//         }}
//         actions={{
//           onStart: (id) => doStartProject(id),
//           onChangeStartDate: (id) => {
//             setActionProjectId(id);
//             setActionDate("");
//             setOpenDateModal("startDate");
//           },
//           onChangeEndDate: (id) => {
//             setActionProjectId(id);
//             setActionDate("");
//             setOpenDateModal("endDate");
//           },
//           onFinish: (id) => doFinishProject(id),
//           onSuspend: (id) => {
//             setActionProjectId(id);
//             setActionReason("");
//             setOpenReasonModal("suspend");
//           },
//           onResume: (id) => doResumeProject(id),
//           onCancel: (id) => {
//             setActionProjectId(id);
//             setActionReason("");
//             setOpenReasonModal("cancel");
//           },
//           onArchive: (id) => doArchiveProject(id),
//         }}
//       />

//       {viewProject && (
//         <ViewProject
//           project={viewProject}
//           open={openView}
//           onOpenChange={setOpenView}
//         />
//       )}

//       {/* Project Members Modal */}
//       <ProjectMembersModal
//         project={membersProject}
//         open={openMembersModal}
//         onOpenChange={(open) => {
//           setOpenMembersModal(open);
//           if (!open) setMembersProject(null);
//         }}
//         onSaveMembers={doSaveProjectMembers}
//       />

//       {/* Project Required Skills Modal */}
//       <ProjectRequiredSkillsModal
//         project={skillsProject}
//         open={openSkillsModal}
//         onOpenChange={(open) => {
//           setOpenSkillsModal(open);
//           if (!open) setSkillsProject(null);
//         }}
//         onSaveSkills={doSaveProjectRequiredSkills}
//       />

//       <PaginationControls
//         pageIndex={pagination.pageIndex}
//         totalPages={pagination.totalPages}
//         hasNextPage={pagination.hasNextPage}
//         hasPreviousPage={pagination.hasPreviousPage}
//         onPrev={prevPage}
//         onNext={nextPage}
//         onGoPage={goToPage}
//       />

//       {/* FORM */}
//       <DialogForm
//         open={open}
//         onOpenChange={(v: any) => {
//           setOpen(v);
//           if (!v) {
//             setEditing(null);
//             reset();
//           }
//         }}
//         title={editing ? "Edit Project" : "Add Project"}
//       >
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//           <FormField
//             label="Code"
//             register={register("code", {
//               required: "کد پروژه الزامی است",
//               maxLength: {
//                 value: 4,
//                 message: "کد پروژه باید حداکثر 4 کاراکتر باشد",
//               },
//             })}
//             error={errors?.code?.message}
//           />

//           <FormField
//             label="Title"
//             register={register("title", {
//               required: "عنوان پروژه الزامی است",
//             })}
//             error={errors?.title?.message}
//           />

//           <FormField
//             label="Employer"
//             register={register("employer", {
//               required: "کارفرما الزامی است",
//             })}
//             error={errors?.employer?.message}
//           />

//           <DropdownField
//             name="priorityLevel"
//             control={control}
//             label="Priority Level"
//             options={priorityLevelOptions}
//             required="اولویت الزامی است"
//             error={errors?.priorityLevel?.message}
//           />

//           <DropdownField
//             name="status"
//             control={control}
//             label="Status"
//             options={projectStatusOptions}
//             required="وضعیت الزامی است"
//             error={errors?.status?.message}
//           />

//           <Controller
//             name="startDate"
//             control={control}
//             rules={{ required: "تاریخ شروع الزامی است" }}
//             render={({ field }) => (
//               <PersianDateTimePicker
//                 label="Start Date"
//                 value={field.value}
//                 onChange={field.onChange}
//                 error={errors?.startDate?.message}
//               />
//             )}
//           />

//           <Controller
//             name="endDate"
//             control={control}
//             rules={{ required: "تاریخ پایان الزامی است" }}
//             render={({ field }) => (
//               <PersianDateTimePicker
//                 label="End Date"
//                 value={field.value}
//                 onChange={field.onChange}
//                 error={errors?.endDate?.message}
//               />
//             )}
//           />

//           <div className="col-span-2">
//             <FormField
//               label="Description"
//               register={register("description")}
//               error={errors?.description?.message}
//               textarea
//               rows={4}
//             />
//           </div>
//         </div>

//         <div className="flex flex-row-reverse gap-2 mt-4">
//           <Button variant="default" onClick={handleSubmit(onSubmit)}>
//             {editing ? "Update" : "Create"}
//           </Button>

//           {!editing && (
//             <Button variant="default" onClick={handleSubmit(handleSaveAndNew)}>
//               Create and New
//             </Button>
//           )}
//         </div>
//       </DialogForm>

//       {/* Date Change Modal */}
//       <DialogForm
//         open={openDateModal !== null}
//         onOpenChange={(v: boolean) => {
//           if (!v) {
//             setOpenDateModal(null);
//             setActionProjectId(null);
//             setActionDate("");
//           }
//         }}
//         title={
//           openDateModal === "startDate"
//             ? "تغییر تاریخ شروع"
//             : "تغییر تاریخ پایان"
//         }
//       >
//         <div className="py-4">
//           <PersianDateTimePicker
//             label={
//               openDateModal === "startDate"
//                 ? "تاریخ شروع جدید"
//                 : "تاریخ پایان جدید"
//             }
//             value={actionDate}
//             onChange={setActionDate}
//           />
//         </div>
//         <div className="flex flex-row-reverse gap-2 mt-4">
//           <Button
//             variant="default"
//             onClick={async () => {
//               if (actionProjectId && actionDate) {
//                 if (openDateModal === "startDate") {
//                   await doChangeStartDate(actionProjectId, actionDate);
//                 } else {
//                   await doChangeEndDate(actionProjectId, actionDate);
//                 }
//                 setOpenDateModal(null);
//                 setActionProjectId(null);
//                 setActionDate("");
//               }
//             }}
//           >
//             ذخیره
//           </Button>
//           <Button
//             variant="outline"
//             onClick={() => {
//               setOpenDateModal(null);
//               setActionProjectId(null);
//               setActionDate("");
//             }}
//           >
//             انصراف
//           </Button>
//         </div>
//       </DialogForm>

//       {/* Reason Modal (Suspend/Cancel) */}
//       <DialogForm
//         open={openReasonModal !== null}
//         onOpenChange={(v: boolean) => {
//           if (!v) {
//             setOpenReasonModal(null);
//             setActionProjectId(null);
//             setActionReason("");
//           }
//         }}
//         title={openReasonModal === "suspend" ? "تعلیق پروژه" : "لغو پروژه"}
//       >
//         <div className="py-4">
//           <div className="flex flex-col gap-1 mb-4">
//             <label className="text-sm">دلیل</label>
//             <textarea
//               className="border rounded p-2 min-h-[80px]"
//               value={actionReason}
//               onChange={(e) => setActionReason(e.target.value)}
//               rows={3}
//             />
//           </div>
//         </div>
//         <div className="flex flex-row-reverse gap-2 mt-4">
//           <Button
//             variant={openReasonModal === "cancel" ? "destructive" : "default"}
//             onClick={async () => {
//               if (actionProjectId) {
//                 if (openReasonModal === "suspend") {
//                   await doSuspendProject(actionProjectId, actionReason);
//                 } else {
//                   await doCancelProject(actionProjectId, actionReason);
//                 }
//                 setOpenReasonModal(null);
//                 setActionProjectId(null);
//                 setActionReason("");
//               }
//             }}
//           >
//             {openReasonModal === "suspend" ? "تعلیق" : "لغو پروژه"}
//           </Button>
//           <Button
//             variant="outline"
//             onClick={() => {
//               setOpenReasonModal(null);
//               setActionProjectId(null);
//               setActionReason("");
//             }}
//           >
//             انصراف
//           </Button>
//         </div>
//       </DialogForm>
//     </div>
//   );
// }

"use client";

import { useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { useProjects } from "@/src/hooks/useProjects";
import DialogForm from "@/src/components/ui/DialogForm";
import FormField from "@/src/components/ui/FormField";
import SearchForm from "@/src/app/skills/SearchForm";
import { useFilterButton } from "@/src/hooks/useFilter";
import { Button } from "@/src/components/ui/button";
import { Plus, Search } from "lucide-react";
import {
  Project,
  priorityLevelOptions,
  projectStatusOptions,
} from "@/src/types/project";
import ProjectTable from "@/src/components/common/ProjectTable";
import DropdownField from "@/src/components/ui/DropdownField";
import PersianDateTimePicker from "@/src/components/ui/PersianDateTimePicker";
import PaginationControls from "@/src/components/ui/PaginationControls";
import ViewProject from "./components/ViewProject";
import ProjectMembersModal from "./components/ProjectMembersModal";
import ProjectRequiredSkillsModal from "./components/ProjectRequiredSkillsModal";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
  BreadcrumbPage,
} from "@/src/components/ui/breadcrumb";

export default function ProjectsPage() {
  const {
    projects,
    addProject,
    editProject,
    removeProject,
    pagination,
    nextPage,
    prevPage,
    goToPage,
    doStartProject,
    doChangeStartDate,
    doFinishProject,
    doSuspendProject,
    doResumeProject,
    doCancelProject,
    doArchiveProject,
    doChangeEndDate,
    doSaveProjectMembers,
    doSaveProjectRequiredSkills,
  } = useProjects();

  const { filtered, query, setQuery, search, resetSearch } =
    useFilterButton<Project>(projects, ["title", "code", "employer"]);

  const [open, setOpen] = useState(false);
  const [openSearch, setOpenSearch] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [viewProject, setViewProject] = useState<Project | null>(null);
  const [openView, setOpenView] = useState(false);
  const [membersProject, setMembersProject] = useState<Project | null>(null);
  const [openMembersModal, setOpenMembersModal] = useState(false);
  const [skillsProject, setSkillsProject] = useState<Project | null>(null);
  const [openSkillsModal, setOpenSkillsModal] = useState(false);

  const [actionProjectId, setActionProjectId] = useState<number | null>(null);
  const [openDateModal, setOpenDateModal] = useState<
    "startDate" | "endDate" | null
  >(null);
  const [openReasonModal, setOpenReasonModal] = useState<
    "suspend" | "cancel" | null
  >(null);
  const [actionDate, setActionDate] = useState("");
  const [actionReason, setActionReason] = useState("");

  const {
    register,
    handleSubmit,
    control,
    watch,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      code: "",
      title: "",
      employer: "",
      description: "",
      priorityLevel: 1,
      status: 1,
      startDate: "",
      endDate: "",
      isArchived: false,
    },
  });

  useEffect(() => {
    resetSearch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projects]);

  const onSubmit = async (data: any) => {
    const success = editing
      ? await editProject({ ...editing, ...data })
      : await addProject(data);

    if (success) {
      if (editing) setEditing(null);
      setOpen(false);
      reset();
      resetSearch();
    }
  };

  const handleSaveAndNew = async (data: any) => {
    const success = await addProject(data);
    if (success) {
      reset({
        code: "",
        title: "",
        employer: "",
        description: "",
        priorityLevel: 1,
        status: 1,
        startDate: "",
        endDate: "",
        isArchived: false,
      });
      setEditing(null);
      resetSearch();
    }
  };

  const startEdit = (p: Project) => {
    setEditing(p);
    setOpen(true);
    setValue("code", p.code);
    setValue("title", p.title);
    setValue("employer", p.employer);
    setValue("description", p.description || "");
    setValue("priorityLevel", p.priorityLevel);
    setValue("status", p.status);
    setValue("startDate", p.startDate || "");
    setValue("endDate", p.endDate || "");
    setValue("isArchived", p.isArchived);
  };

  return (
    <div className="h-screen overflow-hidden flex flex-col bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="h-20 bg-white/80 dark:bg-gray-800/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-700 flex items-center justify-between px-8 shrink-0 sticky top-0 z-10">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-black text-gray-800 dark:text-white tracking-tight">
              پروژه‌ها
            </h2>
            <span className="bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-[11px] font-bold px-2.5 py-1 rounded-full border border-blue-100/50 dark:border-blue-800/50">
              {Array.isArray(filtered) ? filtered.length : 0} پروژه فعال
            </span>
          </div>
          <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">
            مدیریت پروژه‌ها، تخصیص منابع و پیگیری پیشرفت
          </p>
        </div>

        <div className="flex gap-2">
          <Button
            onClick={() => setOpen(true)}
            className="group bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-[0_4px_12px_rgba(79,70,229,0.3)] hover:shadow-[0_6px_16px_rgba(79,70,229,0.4)] flex items-center gap-2 transition-all transform hover:-translate-y-0.5"
          >
            <Plus className="w-5 h-5 transition-transform group-hover:rotate-90" />
            <span>پروژه جدید</span>
          </Button>

          <Button
            variant={openSearch ? "secondary" : "outline"}
            size="icon"
            onClick={() => setOpenSearch(!openSearch)}
            className="rounded-xl"
          >
            <Search className="w-5 h-5" />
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
          <ProjectTable
            projects={Array.isArray(filtered) ? filtered : []}
            onEdit={startEdit}
            onDelete={removeProject}
            onView={(p) => {
              setViewProject(p);
              setOpenView(true);
            }}
            onManageMembers={(p) => {
              setMembersProject(p);
              setOpenMembersModal(true);
            }}
            onManageSkills={(p) => {
              setSkillsProject(p);
              setOpenSkillsModal(true);
            }}
            onStartProject={(id) => doStartProject(id)}
            onSuspendProject={(id) => {
              setActionProjectId(id);
              setActionReason("");
              setOpenReasonModal("suspend");
            }}
            onResumeProject={(id) => doResumeProject(id)}
            onFinishProject={(id) => doFinishProject(id)}
            onCancelProject={(id) => {
              setActionProjectId(id);
              setActionReason("");
              setOpenReasonModal("cancel");
            }}
            onArchiveProject={(id) => doArchiveProject(id)}
            onChangeDates={(p) => {
              setActionProjectId(p.id);
              setActionDate("");
              setOpenDateModal("startDate");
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

      {/* View Project Modal */}
      {viewProject && (
        <ViewProject
          project={viewProject}
          open={openView}
          onOpenChange={setOpenView}
        />
      )}

      {/* Project Members Modal */}
      <ProjectMembersModal
        project={membersProject}
        open={openMembersModal}
        onOpenChange={(open) => {
          setOpenMembersModal(open);
          if (!open) setMembersProject(null);
        }}
        onSaveMembers={doSaveProjectMembers}
      />

      {/* Project Required Skills Modal */}
      <ProjectRequiredSkillsModal
        project={skillsProject}
        open={openSkillsModal}
        onOpenChange={(open) => {
          setOpenSkillsModal(open);
          if (!open) setSkillsProject(null);
        }}
        onSaveSkills={doSaveProjectRequiredSkills}
      />

      {/* ADD/EDIT FORM */}
      <DialogForm
        open={open}
        onOpenChange={(v: any) => {
          setOpen(v);
          if (!v) {
            setEditing(null);
            reset();
          }
        }}
        title={editing ? "ویرایش پروژه" : "افزودن پروژه"}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            label="کد پروژه"
            register={register("code", {
              required: "کد پروژه الزامی است",
              maxLength: {
                value: 4,
                message: "کد پروژه باید حداکثر 4 کاراکتر باشد",
              },
            })}
            error={errors?.code?.message}
          />

          <FormField
            label="عنوان پروژه"
            register={register("title", {
              required: "عنوان پروژه الزامی است",
            })}
            error={errors?.title?.message}
          />

          <FormField
            label="کارفرما"
            register={register("employer", {
              required: "کارفرما الزامی است",
            })}
            error={errors?.employer?.message}
          />

          <DropdownField
            name="priorityLevel"
            control={control}
            label="سطح اولویت"
            options={priorityLevelOptions}
            required="اولویت الزامی است"
            error={errors?.priorityLevel?.message}
          />

          <DropdownField
            name="status"
            control={control}
            label="وضعیت"
            options={projectStatusOptions}
            required="وضعیت الزامی است"
            error={errors?.status?.message}
          />

          <Controller
            name="startDate"
            control={control}
            rules={{ required: "تاریخ شروع الزامی است" }}
            render={({ field }) => (
              <PersianDateTimePicker
                label="تاریخ شروع"
                value={field.value}
                onChange={field.onChange}
                error={errors?.startDate?.message}
              />
            )}
          />

          <Controller
            name="endDate"
            control={control}
            rules={{ required: "تاریخ پایان الزامی است" }}
            render={({ field }) => (
              <PersianDateTimePicker
                label="تاریخ پایان"
                value={field.value}
                onChange={field.onChange}
                error={errors?.endDate?.message}
              />
            )}
          />

          <div className="col-span-2">
            <FormField
              label="توضیحات"
              register={register("description")}
              error={errors?.description?.message}
              textarea
              rows={4}
            />
          </div>
        </div>

        <div className="flex flex-row-reverse gap-2 mt-6">
          <Button
            onClick={handleSubmit(onSubmit)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-[0_2px_8px_rgba(79,70,229,0.25)] hover:shadow-[0_4px_12px_rgba(79,70,229,0.35)] transition-all duration-200"
          >
            {editing ? "به‌روزرسانی" : "ایجاد"}
          </Button>

          {!editing && (
            <Button
              onClick={handleSubmit(handleSaveAndNew)}
              variant="outline"
              className="rounded-xl border-indigo-300 dark:border-indigo-700 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-all duration-200"
            >
              ایجاد و جدید
            </Button>
          )}
        </div>
      </DialogForm>

      {/* Date Change Modal */}
      <DialogForm
        open={openDateModal !== null}
        onOpenChange={(v: boolean) => {
          if (!v) {
            setOpenDateModal(null);
            setActionProjectId(null);
            setActionDate("");
          }
        }}
        title={
          openDateModal === "startDate"
            ? "تغییر تاریخ شروع"
            : "تغییر تاریخ پایان"
        }
      >
        <div className="py-4">
          <PersianDateTimePicker
            label={
              openDateModal === "startDate"
                ? "تاریخ شروع جدید"
                : "تاریخ پایان جدید"
            }
            value={actionDate}
            onChange={setActionDate}
          />
        </div>
        <div className="flex flex-row-reverse gap-2 mt-4">
          <Button
            onClick={async () => {
              if (actionProjectId && actionDate) {
                if (openDateModal === "startDate") {
                  await doChangeStartDate(actionProjectId, actionDate);
                } else {
                  await doChangeEndDate(actionProjectId, actionDate);
                }
                setOpenDateModal(null);
                setActionProjectId(null);
                setActionDate("");
              }
            }}
            className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl"
          >
            ذخیره
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              setOpenDateModal(null);
              setActionProjectId(null);
              setActionDate("");
            }}
            className="rounded-xl"
          >
            انصراف
          </Button>
        </div>
      </DialogForm>

      {/* Reason Modal (Suspend/Cancel) */}
      <DialogForm
        open={openReasonModal !== null}
        onOpenChange={(v: boolean) => {
          if (!v) {
            setOpenReasonModal(null);
            setActionProjectId(null);
            setActionReason("");
          }
        }}
        title={openReasonModal === "suspend" ? "تعلیق پروژه" : "لغو پروژه"}
      >
        <div className="py-4">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              دلیل
            </label>
            <textarea
              className="border border-gray-300 dark:border-gray-600 rounded-xl p-3 min-h-[100px] bg-gray-50/50 dark:bg-gray-800/50 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              value={actionReason}
              onChange={(e) => setActionReason(e.target.value)}
              rows={4}
              placeholder="دلیل خود را وارد کنید..."
            />
          </div>
        </div>
        <div className="flex flex-row-reverse gap-2 mt-4">
          <Button
            variant={openReasonModal === "cancel" ? "destructive" : "default"}
            onClick={async () => {
              if (actionProjectId) {
                if (openReasonModal === "suspend") {
                  await doSuspendProject(actionProjectId, actionReason);
                } else {
                  await doCancelProject(actionProjectId, actionReason);
                }
                setOpenReasonModal(null);
                setActionProjectId(null);
                setActionReason("");
              }
            }}
            className="rounded-xl"
          >
            {openReasonModal === "suspend" ? "تعلیق" : "لغو پروژه"}
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              setOpenReasonModal(null);
              setActionProjectId(null);
              setActionReason("");
            }}
            className="rounded-xl"
          >
            انصراف
          </Button>
        </div>
      </DialogForm>
    </div>
  );
}
