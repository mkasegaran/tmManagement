import { Sprint, CreateSprintPayload } from "@/src/types/sprint";

const API_URL = "http://localhost:8082/api/sprints";

// -------------------------------
// GET PAGINATED SPRINTS
// POST /api/sprints/search
// -------------------------------
export async function getSprints(pageIndex: number, pageSize: number) {
  const res = await fetch(`${API_URL}/search`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ pageIndex, pageSize }),
    cache: "no-store",
  });

  if (!res.ok) throw new Error("Failed to fetch sprints");

  return res.json();
}

// -------------------------------
// GET SPRINT BY ID
// GET /api/sprints/{id}
// -------------------------------
export async function getSprintById(id: number): Promise<Sprint> {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
    cache: "no-store",
  });

  if (!res.ok) throw new Error("Failed to fetch sprint");

  const json = await res.json();
  return json.data || json;
}

// -------------------------------
// CREATE SPRINT
// POST /api/sprints
// -------------------------------
export async function createSprint(
  sprint: CreateSprintPayload
): Promise<Sprint> {
  const res = await fetch(`${API_URL}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(sprint),
  });

  if (!res.ok) throw new Error("Failed to create sprint");

  return res.json();
}

// -------------------------------
// UPDATE SPRINT
// PUT /api/sprints/{id}
// -------------------------------
export async function updateSprint(sprint: Sprint): Promise<Sprint> {
  const res = await fetch(`${API_URL}/${sprint.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(sprint),
  });

  if (!res.ok) throw new Error("Failed to update sprint");

  if (res.status === 204) return sprint;

  const text = await res.text();
  return text ? JSON.parse(text) : sprint;
}

// -------------------------------
// DELETE SPRINT
// DELETE /api/sprints/{id}
// -------------------------------
export async function deleteSprint(id: number): Promise<boolean> {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) throw new Error("Failed to delete sprint");

  return true;
}

// -------------------------------
// START SPRINT
// PUT /api/sprints/start
// -------------------------------
export async function startSprint(
  sprintId: number,
  capacityHours: number
): Promise<boolean> {
  const res = await fetch(`${API_URL}/start`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sprintId, capacityHours }),
  });

  if (!res.ok) throw new Error("Failed to start sprint");

  return true;
}

// -------------------------------
// COMPLETE SPRINT
// PUT /api/sprints/complete
// -------------------------------
export async function completeSprint(
  sprintId: number,
  achievedVelocity: number,
  capacityHoursUsed: number
): Promise<boolean> {
  const res = await fetch(`${API_URL}/complete`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sprintId, achievedVelocity, capacityHoursUsed }),
  });

  if (!res.ok) throw new Error("Failed to complete sprint");

  return true;
}

// -------------------------------
// CANCEL SPRINT
// PUT /api/sprints/cancel
// -------------------------------
export async function cancelSprint(
  sprintId: number,
  reason: string
): Promise<boolean> {
  const res = await fetch(`${API_URL}/cancel`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sprintId, reason }),
  });

  if (!res.ok) throw new Error("Failed to cancel sprint");

  return true;
}

// -------------------------------
// CHANGE SPRINT GOAL
// PUT /api/sprints/change-goal
// -------------------------------
export async function changeSprintGoal(
  sprintId: number,
  newGoal: string
): Promise<boolean> {
  const res = await fetch(`${API_URL}/change-goal`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sprintId, newGoal }),
  });

  if (!res.ok) throw new Error("Failed to change sprint goal");

  return true;
}
