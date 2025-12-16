"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useUsers } from "@/src/hooks/useUsers";
import DialogForm from "@/src/components/ui/DialogForm";
import FormField from "@/src/components/ui/FormField";
import SearchForm from "@/src/app/skills/SearchForm";
import { useFilterButton } from "@/src/hooks/useFilter";
import { Button } from "@/src/components/ui/button";
import { IoMdAdd } from "react-icons/io";
import { IoSearch } from "react-icons/io5";
import { validateIranNationalId } from "@/src/utils/validation";
import { User, seniorityLevelOptions } from "@/src/types/user";
import UserTable from "@/src/components/common/UserTable";
import DropdownField from "@/src/components/ui/DropdownField";
import { degreeTitle } from "../components/TemplateUtility";
import SkillUsers from "./components/SkillUsers";
import PersianDateTimePicker from "@/src/components/ui/PersianDateTimePicker";
import PaginationControls from "@/src/components/ui/PaginationControls";
import ViewUsers from "./components/ViewUsers";
import FileUpload from "@/src/components/ui/FileUpload";

export default function UsersPage() {
  const {
    users,
    addUser,
    editUser,
    removeUser,
    pagination,
    nextPage,
    prevPage,
    goToPage,
  } = useUsers();

  const { filtered, query, setQuery, search, resetSearch } =
    useFilterButton<User>(users, ["firstName"]);

  const [open, setOpen] = useState(false);
  const [openSearch, setOpenSearch] = useState(false);
  const [openSkills, setOpenSkills] = useState(false);
  const [editing, setEditing] = useState<User | null>(null);
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);
  const [viewUser, setViewUser] = useState<User | null>(null);
  const [openView, setOpenView] = useState(false);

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
      userName: "",
      experienceYears: 0,
      seniorityLevel: null as number | null,
      userInfo: {
        firstName: "",
        lastName: "",
        email: "",
        mobile: "",
        phoneNumber: "",
        nationalId: "",
        birthDate: "",
        degree: null,
        address: "",
        gitHubUser: "",
        gitLabUser: "",
        latitude: "",
        longitude: "",
        profileImage: null as string | null,
      },
    },
  });

  useEffect(() => {
    resetSearch();
  }, [users]);

  const onSubmit = async (data: any) => {
    const success = editing
      ? await editUser({ ...editing, ...data })
      : await addUser(data);

    if (success) {
      if (editing) setEditing(null);
      setOpen(false);
      resetSearch();
    }
  };

  const handleSaveAndNew = async (data: any) => {
    const success = await addUser(data);
    if (success) {
      reset({}, { keepValues: false });
      setEditing(null);
      resetSearch();
    }
  };

  const startEdit = (u: User) => {
    setEditing(u);
    setOpen(true);
    Object.entries(u).forEach(([key, value]) => setValue(key as any, value));
  };

  const openSkillUsersModal = (userId: number) => {
    setSelectedUserId(userId);
    setOpenSkills(true);
  };

  return (
    <div className="h-screen overflow-hidden flex flex-col bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="h-20 bg-white/80 dark:bg-gray-800/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-700 flex items-center justify-between px-8 shrink-0 sticky top-0 z-10">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-black text-gray-800 dark:text-white tracking-tight">
              اعضای تیم
            </h2>
            <span className="bg-sky-50 dark:bg-sky-900/30 text-sky-600 dark:text-sky-400 text-[11px] font-bold px-2.5 py-1 rounded-full border border-sky-100/50 dark:border-sky-800/50">
              {Array.isArray(filtered) ? filtered.length : 0} عضو فعال
            </span>
          </div>
          <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">
            مدیریت دسترسی‌ها، مهارت‌ها و ارزیابی عملکرد کاربران
          </p>
        </div>

        <div className="flex gap-2">
          <Button
            onClick={() => setOpen(true)}
            className="group bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-[0_4px_12px_rgba(79,70,229,0.3)] hover:shadow-[0_6px_16px_rgba(79,70,229,0.4)] flex items-center gap-2 transition-all transform hover:-translate-y-0.5"
          >
            <IoMdAdd className="w-5 h-5 transition-transform group-hover:rotate-90" />
            <span>عضو جدید</span>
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
          <UserTable
            users={Array.isArray(filtered) ? filtered : []}
            onEdit={startEdit}
            onDelete={removeUser}
            onSkillUsers={openSkillUsersModal}
            onView={(u) => {
              setViewUser(u);
              setOpenView(true);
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

      {/* Modals */}
      {selectedUserId && (
        <SkillUsers
          userId={selectedUserId}
          open={openSkills}
          onOpenChange={setOpenSkills}
        />
      )}

      {viewUser && (
        <ViewUsers user={viewUser} open={openView} onOpenChange={setOpenView} />
      )}

      {/* Form Dialog */}
      <DialogForm
        open={open}
        onOpenChange={(v: any) => {
          setOpen(v);
          if (!v) setEditing(null);
        }}
        title={editing ? "ویرایش کاربر" : "افزودن کاربر"}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Profile Image Upload - Full Width */}
          <div className="col-span-2 flex justify-center mb-4">
            <FileUpload
              label="تصویر پروفایل"
              value={watch("userInfo.profileImage")}
              onChange={(fileId) =>
                setValue("userInfo.profileImage", fileId, {
                  shouldValidate: true,
                })
              }
              accept="image/*"
              maxSizeMB={5}
              isProfileImage
              placeholder="تصویر پروفایل"
            />
          </div>

          <FormField
            label="نام"
            register={register("userInfo.firstName", {
              required: "نام الزامی است",
            })}
            error={errors?.userInfo?.firstName?.message}
          />

          <FormField
            label="نام خانوادگی"
            register={register("userInfo.lastName", {
              required: "نام خانوادگی الزامی است",
            })}
            error={errors?.userInfo?.lastName?.message}
          />

          <FormField
            label="نام کاربری"
            register={register("userName", {
              required: "نام کاربری الزامی است",
            })}
            error={errors?.userName?.message}
          />

          <FormField
            label="ایمیل"
            register={register("userInfo.email", {
              required: "ایمیل الزامی است",
            })}
            error={errors?.userInfo?.email?.message}
          />

          <FormField
            label="سابقه کار (سال)"
            register={register("experienceYears", {
              required: "سابقه کار الزامی است",
            })}
            error={errors?.experienceYears?.message}
          />

          <DropdownField
            name="seniorityLevel"
            control={control}
            label="سطح ارشدیت"
            options={seniorityLevelOptions}
            required="سطح ارشدیت الزامی است"
            error={errors?.seniorityLevel?.message}
          />

          <FormField
            label="موبایل"
            register={register("userInfo.mobile", {
              pattern: {
                value: /^09\d{9}$/,
                message: "شماره موبایل نامعتبر است",
              },
            })}
            error={errors?.userInfo?.mobile?.message}
          />

          <FormField
            label="تلفن"
            register={register("userInfo.phoneNumber", {
              pattern: {
                value: /^\(?\d{2,4}\)?[- ]?\d{6,8}$/,
                message: "شماره تلفن نامعتبر است",
              },
            })}
            error={errors?.userInfo?.phoneNumber?.message}
          />

          <FormField
            label="کد ملی"
            register={register("userInfo.nationalId", {
              required: "کد ملی الزامی است",
              pattern: {
                value: /^\d{10}$/,
                message: "کد ملی باید 10 رقم باشد",
              },
              validate: (value) =>
                validateIranNationalId(value) || "کد ملی نامعتبر است",
            })}
            error={errors?.userInfo?.nationalId?.message}
          />

          <PersianDateTimePicker
            label="تاریخ تولد"
            value={watch("userInfo.birthDate")}
            onChange={(iso) =>
              setValue("userInfo.birthDate", iso, { shouldValidate: true })
            }
          />

          <DropdownField
            name="userInfo.degree"
            control={control}
            label="مدرک تحصیلی"
            options={degreeTitle}
            required="مدرک تحصیلی الزامی است"
            error={errors?.userInfo?.degree?.message}
          />

          <FormField
            label="آدرس"
            register={register("userInfo.address")}
            error={errors?.userInfo?.address?.message}
            textarea
            rows={3}
          />

          <FormField
            label="GitHub"
            register={register("userInfo.gitHubUser")}
            error={errors?.userInfo?.gitHubUser?.message}
          />

          <FormField
            label="GitLab"
            register={register("userInfo.gitLabUser")}
            error={errors?.userInfo?.gitLabUser?.message}
          />

          <FormField
            label="عرض جغرافیایی"
            register={register("userInfo.latitude")}
            error={errors?.userInfo?.latitude?.message}
          />

          <FormField
            label="طول جغرافیایی"
            register={register("userInfo.longitude")}
            error={errors?.userInfo?.longitude?.message}
          />
        </div>

        <div className="flex flex-row-reverse gap-2 mt-6">
          <Button
            variant="default"
            onClick={handleSubmit(onSubmit)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl"
          >
            {editing ? "به‌روزرسانی" : "ایجاد"}
          </Button>

          {!editing && (
            <Button
              variant="outline"
              onClick={handleSubmit(handleSaveAndNew)}
              className="rounded-xl"
            >
              ایجاد و جدید
            </Button>
          )}
        </div>
      </DialogForm>
    </div>
  );
}
