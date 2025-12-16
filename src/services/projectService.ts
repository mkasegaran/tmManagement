import {
  Project,
  AddProjectMembersRequest,
  AddProjectRequiredSkillsRequest,
} from "@/src/types/project";

const API_URL = "http://localhost:8082/api/projects";

// -------------------------------
// GET ALL PROJECTS (for dropdown)
// GET /api/projects/list
// -------------------------------
export async function getAllProjects(): Promise<
  { id: number; title: string }[]
> {
  const res = await fetch(`${API_URL}/list`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
    cache: "no-store",
  });

  if (!res.ok) throw new Error("Failed to fetch all projects");

  const json = await res.json();
  return json.data || [];
}

// -------------------------------
// 🔥 GET PAGINATED PROJECTS
// -------------------------------
export async function getProjects(pageIndex: number, pageSize: number) {
  const res = await fetch(`${API_URL}/search`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ pageIndex, pageSize }),
    cache: "no-store",
  });

  if (!res.ok) throw new Error("Failed to fetch projects");

  return res.json(); // returns {data, metadata}
}

// -------------------------------
// GET PROJECT BY ID
// -------------------------------
export async function getProjectById(id: number): Promise<Project> {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
    cache: "no-store",
  });

  if (!res.ok) throw new Error("Failed to fetch project");

  const json = await res.json();
  return json.data || json;
}

// -------------------------------
// CREATE PROJECT
// -------------------------------
export async function createProject(
  project: Omit<Project, "id">
): Promise<Project> {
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
export async function updateProject(project: Project): Promise<Project> {
  const res = await fetch(`${API_URL}/${project?.id}`, {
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
export async function deleteProject(id: number): Promise<boolean> {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) throw new Error("Failed to delete project");

  return true;
}

// -------------------------------
// ARCHIVE/UNARCHIVE PROJECT
// -------------------------------
export async function toggleArchiveProject(
  id: number,
  isArchived: boolean
): Promise<boolean> {
  const res = await fetch(`${API_URL}/${id}/archive`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ isArchived }),
  });

  if (!res.ok) throw new Error("Failed to update archive status");

  return true;
}

// -------------------------------
// START PROJECT
// PUT /api/projects/start/{id}
// -------------------------------
export async function startProject(id: number): Promise<boolean> {
  const res = await fetch(`${API_URL}/start/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
  });

  if (!res.ok) throw new Error("Failed to start project");

  return true;
}

// -------------------------------
// CHANGE START DATE
// PUT /api/projects/change-start-date/{id}?startDate=YYYY-MM-DD
// -------------------------------
export async function changeStartDate(
  id: number,
  startDate: string
): Promise<boolean> {
  const res = await fetch(
    `${API_URL}/change-start-date/${id}?startDate=${startDate}`,
    {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
    }
  );

  if (!res.ok) throw new Error("Failed to change start date");

  return true;
}

// -------------------------------
// FINISH PROJECT
// PUT /api/projects/finish/{id}
// -------------------------------
export async function finishProject(id: number): Promise<boolean> {
  const res = await fetch(`${API_URL}/finish/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
  });

  if (!res.ok) throw new Error("Failed to finish project");

  return true;
}

// -------------------------------
// SUSPEND PROJECT
// PUT /api/projects/suspend/{id}
// -------------------------------
export async function suspendProject(
  id: number,
  reason: string
): Promise<boolean> {
  const res = await fetch(`${API_URL}/suspend/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ reason }),
  });

  if (!res.ok) throw new Error("Failed to suspend project");

  return true;
}

// -------------------------------
// RESUME PROJECT
// PUT /api/projects/resume/{id}
// -------------------------------
export async function resumeProject(id: number): Promise<boolean> {
  const res = await fetch(`${API_URL}/resume/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
  });

  if (!res.ok) throw new Error("Failed to resume project");

  return true;
}

// -------------------------------
// CANCEL PROJECT
// PUT /api/projects/cancel/{id}
// -------------------------------
export async function cancelProject(
  id: number,
  reason: string
): Promise<boolean> {
  const res = await fetch(`${API_URL}/cancel/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ reason }),
  });

  if (!res.ok) throw new Error("Failed to cancel project");

  return true;
}

// -------------------------------
// ARCHIVE PROJECT
// PUT /api/projects/archive/{id}
// -------------------------------
export async function archiveProject(id: number): Promise<boolean> {
  const res = await fetch(`${API_URL}/archive/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
  });

  if (!res.ok) throw new Error("Failed to archive project");

  return true;
}

// -------------------------------
// CHANGE END DATE
// PUT /api/projects/end-date/{id}
// -------------------------------
export async function changeEndDate(
  id: number,
  endDate: string
): Promise<boolean> {
  const res = await fetch(`${API_URL}/end-date/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ endDate }),
  });

  if (!res.ok) throw new Error("Failed to change end date");

  return true;
}

// -------------------------------
// ADD PROJECT MEMBERS
// POST /api/projects/members
// -------------------------------
export async function addProjectMembers(
  payload: AddProjectMembersRequest
): Promise<boolean> {
  const res = await fetch(`${API_URL}/members`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("Failed to add project members");

  return true;
}

// -------------------------------
// DELETE PROJECT MEMBER
// DELETE /api/projects/members/{projectId}/users/{userId}
// -------------------------------
export async function deleteProjectMember(
  projectId: number,
  userId: number
): Promise<boolean> {
  const res = await fetch(`${API_URL}/members/${projectId}/users/${userId}`, {
    method: "DELETE",
  });

  if (!res.ok) throw new Error("Failed to delete project member");

  return true;
}

// -------------------------------
// ADD PROJECT REQUIRED SKILLS
// POST /api/projects/required-skills
// -------------------------------
export async function addProjectRequiredSkills(
  payload: AddProjectRequiredSkillsRequest
): Promise<boolean> {
  const res = await fetch(`${API_URL}/required-skills`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("Failed to add project required skills");

  return true;
}
