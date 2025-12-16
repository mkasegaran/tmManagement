// // import { User } from "@/types/user";
// import { UserSkill, User } from "../types/user";

// const API_URL = "http://localhost:8082/api/users";

// export async function getUsers(pageIndex = 1, pageSize = 10) {
//   const res = await fetch(`${API_URL}/search`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({
//       pageIndex,
//       pageSize,
//     }),
//     cache: "no-store",
//   });

//   const json = await res.json();
//   return json; // should contain data + metadata
// }

// export async function getUserSkills(userId: number): Promise<UserSkill[]> {
//   const res = await fetch(`${API_URL}/${userId}`, {
//     method: "GET",
//     headers: { "Content-Type": "application/json" },
//     cache: "no-store",
//   });

//   if (!res.ok) throw new Error("Failed to fetch user skills");

//   const json = await res.json();

//   // Return only the skills array
//   return json.data?.skills || [];
// }

// export async function createUser(user: Omit<User, "id">): Promise<User> {
//   const res = await fetch(`${API_URL}/create`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(user),
//   });
//   console.log("res", res);
//   if (!res.ok) throw new Error("Failed to create user");
//   return res.json();
// }
// export async function createUserSkills(userSkills: any): Promise<boolean> {
//   const res = await fetch(`${API_URL}/add-skills`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(userSkills),
//   });

//   console.log("res", res);

//   // API returns 204 No Content
//   if (res.status === 204) return true;

//   if (!res.ok) throw new Error("Failed to create userSkill");

//   // Only parse JSON when API actually returns JSON
//   try {
//     return await res.json();
//   } catch {
//     return true;
//   }
// }
// export async function updateUser(user: User): Promise<User> {
//   const res = await fetch(`${API_URL}/${user?.id}`, {
//     method: "PUT",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(user),
//   });
//   if (!res.ok) {
//     throw new Error("Failed to update user");
//   }
//   if (res.status === 204) {
//     return user;
//   }

//   const text = await res.text();
//   if (!text) {
//     return user;
//   }

//   return JSON.parse(text);
// }

// export async function deleteUser(id: number): Promise<boolean> {
//   const res = await fetch(`${API_URL}/delete/${id}`, {
//     method: "PUT",
//   });

//   if (!res.ok) throw new Error("Failed to delete user");
//   return true;
// }

import { UserSkill, User, CreateUserSkills } from "../types/user";
import { SimpleUser } from "../types/project";

const API_URL = "http://localhost:8082/api/users";

// ===============================
// 📌 گرفتن همه کاربران (برای dropdown)
// GET /api/users/all
// ===============================
export async function getAllUsers(): Promise<SimpleUser[]> {
  const res = await fetch(`${API_URL}/all`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
    cache: "no-store",
  });

  if (!res.ok) throw new Error("Failed to fetch all users");

  const json = await res.json();
  return json.data || [];
}

// ===============================
// 📌 ۱) گرفتن لیست کاربران
// ===============================
export async function getUsers(pageIndex = 1, pageSize = 10) {
  const res = await fetch(`${API_URL}/search`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ pageIndex, pageSize }),
    cache: "no-store",
  });

  if (!res.ok) throw new Error("Failed to fetch users");

  return await res.json();
}

// ===============================
// 📌 ۲) فقط گرفتن skills کاربر
// ===============================
export async function getUserSkills(userId: number): Promise<UserSkill[]> {
  const res = await fetch(`${API_URL}/${userId}`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
    cache: "no-store",
  });

  if (!res.ok) throw new Error("Failed to fetch user skills");

  const json = await res.json();

  return json.data?.skills || [];
}

// ===============================
// 📌 ۳) ایجاد کاربر جدید
// ===============================
export async function createUser(user: Omit<User, "id">): Promise<User> {
  const res = await fetch(`${API_URL}/create`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  });

  if (!res.ok) throw new Error("Failed to create user");

  return await res.json();
}

// ===============================
// 📌 ۴) افزودن مهارت‌ها
// API → returns 204 No Content
// ===============================
export async function createUserSkills(
  payload: CreateUserSkills
): Promise<boolean> {
  const res = await fetch(`${API_URL}/add-skills`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  console.log("res", res);

  // API returns nothing (204)
  if (res.status === 204) return true;

  if (!res.ok) throw new Error("Failed to create user skills");

  // If server returns JSON anyway
  const text = await res.text();
  if (!text) return true;

  return JSON.parse(text);
}

// ===============================
// 📌 ۵) بروزرسانی کاربر
// ===============================
export async function updateUser(user: User): Promise<User> {
  const res = await fetch(`${API_URL}/${user.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  });

  if (!res.ok) throw new Error("Failed to update user");

  // API: PUT returns 204
  if (res.status === 204) return user;

  const text = await res.text();
  if (!text) return user;

  return JSON.parse(text);
}

// ===============================
// 📌 ۶) حذف کاربر
// ===============================
export async function deleteUser(id: number): Promise<boolean> {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) throw new Error("Failed to delete user");

  return true;
}
