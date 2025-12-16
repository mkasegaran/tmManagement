import { Skill } from "../types/skill";

const API_URL = "http://localhost:8082/api/skills";

// -------------------------------
// GET ALL SKILLS (for dropdown)
// -------------------------------
export interface SkillListItem {
  id: number;
  title: string;
  category: number;
}

export async function getAllSkills(): Promise<SkillListItem[]> {
  const res = await fetch(`${API_URL}/list`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
    cache: "no-store",
  });

  if (!res.ok) throw new Error("Failed to fetch all skills");

  const json = await res.json();
  return json.data || [];
}

// -------------------------------
// 🔥 GET PAGINATED PROJECTS
// -------------------------------
export async function getSkills(pageIndex: number, pageSize: number) {
  const res = await fetch(`${API_URL}/search`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      pageIndex,
      pageSize,
    }),
    cache: "no-store",
  });

  if (!res.ok) throw new Error("Failed to fetch projects");

  return res.json(); // returns {data, metadata}
}

export async function createSkill(project: Omit<Skill, "id">): Promise<Skill> {
  const res = await fetch(`${API_URL}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(project),
  });

  if (!res.ok) throw new Error("Failed to create project");

  return res.json();
}

// -------------------------------
// UPDATE PROJECT
// -------------------------------
export async function updateSkill(project: Skill): Promise<Skill> {
  const res = await fetch(`${API_URL}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(project),
  });

  if (!res.ok) throw new Error("Failed to update project");

  if (res.status === 204) return project;

  const text = await res.text();
  return text ? JSON.parse(text) : project;
}

// -------------------------------
// DELETE PROJECT
// -------------------------------
export async function deleteSkill(id: number): Promise<boolean> {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) throw new Error("Failed to delete project");

  return true;
}
