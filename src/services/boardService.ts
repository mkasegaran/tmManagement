import {
  Board,
  BoardColumn,
  BoardInfo,
  BoardResponse,
  CreateBoardDto,
  CreateColumnDto,
  CreateSwimlaneDto,
  ReorderColumnsDto,
  Swimlane,
  UpdateBoardDto,
  UpdateColumnDto,
  UpdateSwimlaneDto,
} from "../types/board";

const API_BASE_URL = "http://localhost:8082/api/boards";

// ============== Board APIs ==============

// دریافت فهرست بردهای یک پروژه
export async function getBoardsByProject(
  projectId: number
): Promise<BoardInfo[]> {
  const response = await fetch(`${API_BASE_URL}/project/${projectId}`);
  if (!response.ok) {
    throw new Error("Failed to fetch boards");
  }
  const result: BoardResponse<BoardInfo[]> = await response.json();
  if (result.failed) {
    throw new Error(result.message);
  }
  return result.data;
}

// دریافت جزئیات یک برد
export async function getBoardById(id: number): Promise<Board> {
  const response = await fetch(`${API_BASE_URL}/${id}`);
  if (!response.ok) {
    throw new Error("Failed to fetch board");
  }
  const result: BoardResponse<Board> = await response.json();
  if (result.failed) {
    throw new Error(result.message);
  }
  return result.data;
}

// ایجاد برد جدید
export async function createBoard(data: CreateBoardDto): Promise<Board> {
  const response = await fetch(API_BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error("Failed to create board");
  }
  const result: BoardResponse<Board> = await response.json();
  if (result.failed) {
    throw new Error(result.message);
  }
  return result.data;
}

// ویرایش برد
export async function updateBoard(
  id: number,
  data: UpdateBoardDto
): Promise<Board> {
  const response = await fetch(`${API_BASE_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error("Failed to update board");
  }
  const result: BoardResponse<Board> = await response.json();
  if (result.failed) {
    throw new Error(result.message);
  }
  return result.data;
}

// حذف برد
export async function deleteBoard(id: number): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) {
    throw new Error("Failed to delete board");
  }
}

// ============== Column APIs ==============

// دریافت ستون‌های یک برد
export async function getColumnsByBoard(
  boardId: number
): Promise<BoardColumn[]> {
  const response = await fetch(`${API_BASE_URL}/${boardId}/columns`);
  if (!response.ok) {
    throw new Error("Failed to fetch columns");
  }
  const result: BoardResponse<BoardColumn[]> = await response.json();
  if (result.failed) {
    throw new Error(result.message);
  }
  return result.data;
}

// افزودن ستون جدید
export async function createColumn(
  data: CreateColumnDto
): Promise<BoardColumn> {
  const response = await fetch(`${API_BASE_URL}/columns`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error("Failed to create column");
  }
  const result: BoardResponse<BoardColumn> = await response.json();
  if (result.failed) {
    throw new Error(result.message);
  }
  return result.data;
}

// ویرایش ستون
export async function updateColumn(
  id: number,
  data: UpdateColumnDto
): Promise<BoardColumn> {
  const response = await fetch(`${API_BASE_URL}/columns/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error("Failed to update column");
  }
  const result: BoardResponse<BoardColumn> = await response.json();
  if (result.failed) {
    throw new Error(result.message);
  }
  return result.data;
}

// حذف ستون
export async function deleteColumn(id: number): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/columns/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) {
    throw new Error("Failed to delete column");
  }
}

// ترتیب‌دهی مجدد ستون‌ها
export async function reorderColumns(data: ReorderColumnsDto): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/columns/reorder`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error("Failed to reorder columns");
  }
}

// ============== Swimlane APIs ==============

// دریافت اسویملین‌های یک برد
export async function getSwimlanesByBoard(
  boardId: number
): Promise<Swimlane[]> {
  const response = await fetch(`${API_BASE_URL}/${boardId}/swimlanes`);
  if (!response.ok) {
    throw new Error("Failed to fetch swimlanes");
  }
  const result: BoardResponse<Swimlane[]> = await response.json();
  if (result.failed) {
    throw new Error(result.message);
  }
  return result.data;
}

// افزودن اسویملین جدید
export async function createSwimlane(
  data: CreateSwimlaneDto
): Promise<Swimlane> {
  const response = await fetch(`${API_BASE_URL}/swimlanes`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error("Failed to create swimlane");
  }
  const result: BoardResponse<Swimlane> = await response.json();
  if (result.failed) {
    throw new Error(result.message);
  }
  return result.data;
}

// ویرایش اسویملین
export async function updateSwimlane(
  id: number,
  data: UpdateSwimlaneDto
): Promise<Swimlane> {
  const response = await fetch(`${API_BASE_URL}/swimlanes/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error("Failed to update swimlane");
  }
  const result: BoardResponse<Swimlane> = await response.json();
  if (result.failed) {
    throw new Error(result.message);
  }
  return result.data;
}

// حذف اسویملین
export async function deleteSwimlane(id: number): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/swimlanes/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) {
    throw new Error("Failed to delete swimlane");
  }
}
