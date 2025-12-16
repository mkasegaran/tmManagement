import { useEffect, useState } from "react";

import { deleteSkill, updateSkill } from "@/src/services/skillService";
import { toast } from "sonner";
import { Skill } from "../types/skill";
import { createSkill, getSkills } from "../services/skillService";

export const useSkills = (pageSize = 10) => {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);

  const [pagination, setPagination] = useState({
    pageIndex: 1,
    pageSize,
    totalPages: 1,
    hasNextPage: false,
    hasPreviousPage: false,
  });

  const loadSkillsPage = async (page = 1) => {
    try {
      const res = await getSkills(page, pageSize); // MUST send page + pageSize

      setSkills(res.data || []);

      setPagination({
        pageIndex: res.metadata.pageIndex,
        pageSize: res.metadata.pageSize,
        totalPages: res.metadata.totalPages,
        hasNextPage: res.metadata.hasNextPage,
        hasPreviousPage: res.metadata.hasPreviousPage,
      });
    } catch (err) {
      toast.error("Failed to load skills.");
    }
  };

  // const loadUsers = async () => {
  //   try {
  //     const list = await getList();
  //     setSkills(Array.isArray(list) ? list : []);
  //   } catch {
  //     toast.error("Failed to load skill users.");
  //   }
  // };

  useEffect(() => {
    (async () => {
      await loadSkillsPage(1);
      setLoading(false);
    })();
  }, []);

  return {
    skills,
    loading,
    pagination,

    nextPage: () => {
      if (pagination.hasNextPage) loadSkillsPage(pagination.pageIndex + 1);
    },

    prevPage: () => {
      if (pagination.hasPreviousPage) loadSkillsPage(pagination.pageIndex - 1);
    },

    goToPage: (page: number) => {
      if (page >= 1 && page <= pagination.totalPages) {
        loadSkillsPage(page);
      }
    },

    addSkill: async (payload: Omit<Skill, "id" | "createdAt">) => {
      try {
        await createSkill(payload);
        toast.success("skill created!");
        await loadSkillsPage(1); // refresh first page
        return true;
      } catch {
        toast.error("Failed to create skill.");
        return false;
      }
    },

    editSkill: async (skill: Skill) => {
      try {
        await updateSkill(skill);
        toast.success("skill updated!");
        await loadSkillsPage(pagination.pageIndex);
        return true;
      } catch {
        toast.error("Failed to update skill.");
        return false;
      }
    },

    removeSkill: async (id: number) => {
      try {
        await deleteSkill(id);
        toast.success("skill deleted!");

        // If last item on page, go back one page
        if (skills.length === 1 && pagination.pageIndex > 1) {
          await loadSkillsPage(pagination.pageIndex - 1);
        } else {
          await loadSkillsPage(pagination.pageIndex);
        }

        return true;
      } catch {
        toast.error("Failed to delete skill.");
        return false;
      }
    },
  };
};
