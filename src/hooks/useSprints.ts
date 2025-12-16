import { useEffect, useState } from "react";
import { Sprint, CreateSprintPayload } from "@/src/types/sprint";
import {
  getSprints,
  createSprint,
  updateSprint,
  deleteSprint,
  getSprintById,
} from "@/src/services/sprintService";
import { toast } from "sonner";

export const useSprints = (pageSize = 10) => {
  const [sprints, setSprints] = useState<Sprint[]>([]);
  const [loading, setLoading] = useState(true);

  const [pagination, setPagination] = useState({
    pageIndex: 1,
    pageSize,
    totalPages: 1,
    hasNextPage: false,
    hasPreviousPage: false,
  });

  const loadSprintsPage = async (page = 1) => {
    try {
      const res = await getSprints(page, pageSize);

      setSprints(res.data || []);

      setPagination({
        pageIndex: res.metadata.pageIndex,
        pageSize: res.metadata.pageSize,
        totalPages: res.metadata.totalPages,
        hasNextPage: res.metadata.hasNextPage,
        hasPreviousPage: res.metadata.hasPreviousPage,
      });
    } catch (err) {
      toast.error("خطا در بارگذاری اسپرینت‌ها");
    }
  };

  useEffect(() => {
    (async () => {
      await loadSprintsPage(1);
      setLoading(false);
    })();
  }, []);

  return {
    sprints,
    loading,
    pagination,

    nextPage: () => {
      if (pagination.hasNextPage) loadSprintsPage(pagination.pageIndex + 1);
    },

    prevPage: () => {
      if (pagination.hasPreviousPage) loadSprintsPage(pagination.pageIndex - 1);
    },

    goToPage: (page: number) => {
      if (page >= 1 && page <= pagination.totalPages) {
        loadSprintsPage(page);
      }
    },

    getSprint: async (id: number): Promise<Sprint | null> => {
      try {
        return await getSprintById(id);
      } catch {
        toast.error("خطا در بارگذاری اسپرینت");
        return null;
      }
    },

    addSprint: async (payload: CreateSprintPayload) => {
      try {
        await createSprint(payload);
        toast.success("اسپرینت ایجاد شد!");
        await loadSprintsPage(1);
        return true;
      } catch {
        toast.error("خطا در ایجاد اسپرینت");
        return false;
      }
    },

    editSprint: async (sprint: Sprint) => {
      try {
        await updateSprint(sprint);
        toast.success("اسپرینت بروزرسانی شد!");
        await loadSprintsPage(pagination.pageIndex);
        return true;
      } catch {
        toast.error("خطا در بروزرسانی اسپرینت");
        return false;
      }
    },

    removeSprint: async (id: number) => {
      try {
        await deleteSprint(id);
        toast.success("اسپرینت حذف شد!");

        if (sprints.length === 1 && pagination.pageIndex > 1) {
          await loadSprintsPage(pagination.pageIndex - 1);
        } else {
          await loadSprintsPage(pagination.pageIndex);
        }

        return true;
      } catch {
        toast.error("خطا در حذف اسپرینت");
        return false;
      }
    },

    refreshSprints: () => loadSprintsPage(pagination.pageIndex),
  };
};
