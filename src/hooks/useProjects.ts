import { useEffect, useState } from "react";
import {
  Project,
  AddProjectMembersRequest,
  ProjectRoleType,
  AddProjectRequiredSkillsRequest,
  SkillLevelType,
} from "@/src/types/project";
import {
  getProjects,
  createProject,
  deleteProject,
  updateProject,
  getProjectById,
  toggleArchiveProject,
  startProject,
  changeStartDate,
  finishProject,
  suspendProject,
  resumeProject,
  cancelProject,
  archiveProject,
  changeEndDate,
  addProjectMembers,
  deleteProjectMember,
  addProjectRequiredSkills,
} from "@/src/services/projectService";
import { toast } from "sonner";

export const useProjects = (pageSize = 10) => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  const [pagination, setPagination] = useState({
    pageIndex: 1,
    pageSize,
    totalPages: 1,
    hasNextPage: false,
    hasPreviousPage: false,
  });

  const loadProjectsPage = async (page = 1) => {
    try {
      const res = await getProjects(page, pageSize);

      setProjects(res.data || []);

      setPagination({
        pageIndex: res.metadata.pageIndex,
        pageSize: res.metadata.pageSize,
        totalPages: res.metadata.totalPages,
        hasNextPage: res.metadata.hasNextPage,
        hasPreviousPage: res.metadata.hasPreviousPage,
      });
    } catch (err) {
      toast.error("Failed to load projects.");
    }
  };

  useEffect(() => {
    (async () => {
      await loadProjectsPage(1);
      setLoading(false);
    })();
  }, []);

  return {
    projects,
    loading,
    pagination,

    nextPage: () => {
      if (pagination.hasNextPage) loadProjectsPage(pagination.pageIndex + 1);
    },

    prevPage: () => {
      if (pagination.hasPreviousPage)
        loadProjectsPage(pagination.pageIndex - 1);
    },

    goToPage: (page: number) => {
      if (page >= 1 && page <= pagination.totalPages) {
        loadProjectsPage(page);
      }
    },

    getProject: async (id: number): Promise<Project | null> => {
      try {
        return await getProjectById(id);
      } catch {
        toast.error("Failed to load project.");
        return null;
      }
    },

    addProject: async (payload: Omit<Project, "id">) => {
      try {
        await createProject(payload);
        toast.success("Project created!");
        await loadProjectsPage(1);
        return true;
      } catch {
        toast.error("Failed to create project.");
        return false;
      }
    },

    editProject: async (project: Project) => {
      try {
        await updateProject(project);
        toast.success("Project updated!");
        await loadProjectsPage(pagination.pageIndex);
        return true;
      } catch {
        toast.error("Failed to update project.");
        return false;
      }
    },

    removeProject: async (id: number) => {
      try {
        await deleteProject(id);
        toast.success("Project deleted!");

        if (projects.length === 1 && pagination.pageIndex > 1) {
          await loadProjectsPage(pagination.pageIndex - 1);
        } else {
          await loadProjectsPage(pagination.pageIndex);
        }

        return true;
      } catch {
        toast.error("Failed to delete project.");
        return false;
      }
    },

    archiveProject: async (id: number, isArchived: boolean) => {
      try {
        await toggleArchiveProject(id, isArchived);
        toast.success(isArchived ? "Project archived!" : "Project unarchived!");
        await loadProjectsPage(pagination.pageIndex);
        return true;
      } catch {
        toast.error("Failed to update archive status.");
        return false;
      }
    },

    // شروع پروژه
    doStartProject: async (id: number) => {
      try {
        await startProject(id);
        toast.success("پروژه شروع شد!");
        await loadProjectsPage(pagination.pageIndex);
        return true;
      } catch {
        toast.error("خطا در شروع پروژه");
        return false;
      }
    },

    // تغییر تاریخ شروع
    doChangeStartDate: async (id: number, startDate: string) => {
      try {
        await changeStartDate(id, startDate);
        toast.success("تاریخ شروع تغییر کرد!");
        await loadProjectsPage(pagination.pageIndex);
        return true;
      } catch {
        toast.error("خطا در تغییر تاریخ شروع");
        return false;
      }
    },

    // پایان پروژه
    doFinishProject: async (id: number) => {
      try {
        await finishProject(id);
        toast.success("پروژه به پایان رسید!");
        await loadProjectsPage(pagination.pageIndex);
        return true;
      } catch {
        toast.error("خطا در پایان پروژه");
        return false;
      }
    },

    // تعلیق پروژه
    doSuspendProject: async (id: number, reason: string) => {
      try {
        await suspendProject(id, reason);
        toast.success("پروژه تعلیق شد!");
        await loadProjectsPage(pagination.pageIndex);
        return true;
      } catch {
        toast.error("خطا در تعلیق پروژه");
        return false;
      }
    },

    // از سرگیری پروژه
    doResumeProject: async (id: number) => {
      try {
        await resumeProject(id);
        toast.success("پروژه از سر گرفته شد!");
        await loadProjectsPage(pagination.pageIndex);
        return true;
      } catch {
        toast.error("خطا در از سرگیری پروژه");
        return false;
      }
    },

    // لغو پروژه
    doCancelProject: async (id: number, reason: string) => {
      try {
        await cancelProject(id, reason);
        toast.success("پروژه لغو شد!");
        await loadProjectsPage(pagination.pageIndex);
        return true;
      } catch {
        toast.error("خطا در لغو پروژه");
        return false;
      }
    },

    // آرشیو پروژه
    doArchiveProject: async (id: number) => {
      try {
        await archiveProject(id);
        toast.success("پروژه آرشیو شد!");
        await loadProjectsPage(pagination.pageIndex);
        return true;
      } catch {
        toast.error("خطا در آرشیو پروژه");
        return false;
      }
    },

    // تغییر تاریخ پایان
    doChangeEndDate: async (id: number, endDate: string) => {
      try {
        await changeEndDate(id, endDate);
        toast.success("تاریخ پایان تغییر کرد!");
        await loadProjectsPage(pagination.pageIndex);
        return true;
      } catch {
        toast.error("خطا در تغییر تاریخ پایان");
        return false;
      }
    },

    // افزودن عضو به پروژه
    doAddProjectMember: async (
      projectId: number,
      userId: number,
      role: ProjectRoleType
    ) => {
      try {
        const payload: AddProjectMembersRequest = {
          projectId,
          userRoles: [{ userId, role }],
        };
        await addProjectMembers(payload);
        toast.success("عضو جدید اضافه شد!");
        await loadProjectsPage(pagination.pageIndex);
        return true;
      } catch {
        toast.error("خطا در افزودن عضو");
        return false;
      }
    },

    // حذف عضو از پروژه
    doRemoveProjectMember: async (projectId: number, userId: number) => {
      try {
        await deleteProjectMember(projectId, userId);
        toast.success("عضو حذف شد!");
        await loadProjectsPage(pagination.pageIndex);
        return true;
      } catch {
        toast.error("خطا در حذف عضو");
        return false;
      }
    },

    // ذخیره تغییرات اعضای پروژه (batch)
    doSaveProjectMembers: async (
      projectId: number,
      toAdd: { userId: number; role: ProjectRoleType }[],
      toRemove: number[]
    ) => {
      try {
        // Add new members
        if (toAdd.length > 0) {
          const payload: AddProjectMembersRequest = {
            projectId,
            userRoles: toAdd,
          };
          await addProjectMembers(payload);
        }

        // Remove members
        for (const userId of toRemove) {
          await deleteProjectMember(projectId, userId);
        }

        toast.success("تغییرات اعضا ذخیره شد!");
        await loadProjectsPage(pagination.pageIndex);
        return true;
      } catch {
        toast.error("خطا در ذخیره تغییرات");
        return false;
      }
    },

    // ذخیره مهارت‌های مورد نیاز پروژه
    doSaveProjectRequiredSkills: async (
      projectId: number,
      skills: { skillId: number; requiredLevel: SkillLevelType }[]
    ) => {
      try {
        if (skills.length > 0) {
          const payload: AddProjectRequiredSkillsRequest = {
            projectId,
            projectRequiredSkills: skills,
          };
          await addProjectRequiredSkills(payload);
        }

        toast.success("مهارت‌های مورد نیاز ذخیره شد!");
        await loadProjectsPage(pagination.pageIndex);
        return true;
      } catch {
        toast.error("خطا در ذخیره مهارت‌ها");
        return false;
      }
    },

    refreshProjects: () => loadProjectsPage(pagination.pageIndex),
  };
};
