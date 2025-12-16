import { useState, useEffect } from "react";
import { toast } from "sonner";
import {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
  getUserSkills,
  createUserSkills,
} from "@/src/services/userService";
import { User, UserSkill } from "@/src/types/user";

// تایپ برای ارسال مهارت‌ها به API
export interface CreateUserSkills {
  userId: number;
  userSkills: { skillId: number; level: number }[];
}

export const useUsers = (pageSize = 10) => {
  const [users, setUsers] = useState<User[]>([]);
  const [pagination, setPagination] = useState({
    pageIndex: 1,
    pageSize,
    totalPages: 1,
    hasNextPage: false,
    hasPreviousPage: false,
  });

  const loadPage = async (page = 1) => {
    try {
      const res = await getUsers(page, pageSize);
      setUsers(res.data || []);

      setPagination({
        pageIndex: res.metadata.pageIndex,
        pageSize: res.metadata.pageSize,
        totalPages: res.metadata.totalPages,
        hasNextPage: res.metadata.hasNextPage,
        hasPreviousPage: res.metadata.hasPreviousPage,
      });
    } catch (err) {
      toast.error("Failed to load users.");
    }
  };

  useEffect(() => {
    loadPage(1);
  }, []);

  return {
    users,
    pagination,

    nextPage: () => {
      if (pagination.hasNextPage) loadPage(pagination.pageIndex + 1);
    },
    prevPage: () => {
      if (pagination.hasPreviousPage) loadPage(pagination.pageIndex - 1);
    },
    goToPage: (page: number) => loadPage(page),

    addUser: async (u: Omit<User, "id" | "createdAt">) => {
      try {
        await createUser(u);
        toast.success("User added successfully!");
        await loadPage(1);
        return true;
      } catch {
        toast.error("Failed to add user.");
        return false;
      }
    },

    editUser: async (u: User) => {
      try {
        await updateUser(u);
        toast.success("User updated successfully!");
        await loadPage(pagination.pageIndex);
        return true;
      } catch {
        toast.error("Failed to update user.");
        return false;
      }
    },

    removeUser: async (id: number) => {
      try {
        await deleteUser(id);
        toast.success("User deleted successfully!");
        await loadPage(pagination.pageIndex);
        return true;
      } catch {
        toast.error("Failed to delete user.");
        return false;
      }
    },

    getUserSkills: async (userId: number): Promise<UserSkill[]> => {
      try {
        const skills = await getUserSkills(userId);
        return skills;
      } catch {
        toast.error("Failed to load user skills.");
        return [];
      }
    },

    addUserSkills: async (payload: CreateUserSkills) => {
      try {
        const res = await createUserSkills(payload);
        console.log("UserSkills Saved:", res);
        toast.success("User skills saved successfully!");
        return true;
      } catch (err) {
        console.error("ERR Save Skills:", err);
        toast.error("Failed to save user skills.");
        return false;
      }
    },
  };
};
