// Board Types

// نوع برد
export enum BoardType {
  Kanban = 1,
  Scrum = 2,
}

// وضعیت مپ شده برای ستون
export enum MappedState {
  Todo = 1,
  InProgress = 2,
  Done = 3,
}

// ستون برد
export interface BoardColumn {
  id: number;
  boardId: number;
  name: string;
  order: number;
  mappedState: MappedState;
  mappedStateTitle: string;
  maxTaskCount: number;
  minTaskCount: number;
  isDoneColumn: boolean;
  currentTaskCount: number;
  isWipLimitRespected: boolean;
}

// اسویملین
export interface Swimlane {
  id: number;
  boardId: number;
  name: string;
  order: number;
  colorCode: string;
  isDefault: boolean;
  currentTaskCount: number;
}

// برد
export interface Board {
  id: number;
  projectId: number;
  projectName: string;
  name: string;
  type: BoardType;
  typeTitle: string;
  columnsCount: number;
  swimlanesCount: number;
  columns: BoardColumn[];
  swimlanes: Swimlane[];
}

// DTO برای ایجاد برد
export interface CreateBoardDto {
  projectId: number;
  name: string;
  type: BoardType;
}

// DTO برای ویرایش برد
export interface UpdateBoardDto {
  id: number;
  name: string;
  type: BoardType;
}

// DTO برای ایجاد ستون
export interface CreateColumnDto {
  boardId: number;
  name: string;
  order: number;
  mappedState: MappedState;
  maxTaskCount: number;
  minTaskCount: number;
  isDoneColumn: boolean;
}

// DTO برای ویرایش ستون
export interface UpdateColumnDto {
  id: number;
  name: string;
  order: number;
  mappedState: MappedState;
  maxTaskCount: number;
  minTaskCount: number;
  isDoneColumn: boolean;
}

// DTO برای ترتیب‌دهی مجدد ستون‌ها
export interface ReorderColumnsDto {
  boardId: number;
  columnIds: number[];
}

// DTO برای ایجاد اسویملین
export interface CreateSwimlaneDto {
  boardId: number;
  name: string;
  order: number;
  colorCode: string;
  isDefault: boolean;
}

// DTO برای ویرایش اسویملین
export interface UpdateSwimlaneDto {
  id: number;
  name: string;
  order: number;
  colorCode: string;
  isDefault: boolean;
}

// Response wrapper
export interface BoardResponse<T> {
  failed: boolean;
  message: string;
  succeeded: boolean;
  code: number;
  data: T;
}

// Board info for list
export interface BoardInfo {
  id: number;
  projectId: number;
  projectName: string;
  name: string;
  type: BoardType;
  typeTitle: string;
  columnsCount: number;
  swimlanesCount: number;
}
