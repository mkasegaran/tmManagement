"use client";

import { useState, useCallback } from "react";
import { toast } from "sonner";
import {
  Board,
  BoardColumn,
  BoardInfo,
  CreateBoardDto,
  CreateColumnDto,
  CreateSwimlaneDto,
  ReorderColumnsDto,
  Swimlane,
  UpdateBoardDto,
  UpdateColumnDto,
  UpdateSwimlaneDto,
} from "../types/board";
import * as boardService from "../services/boardService";

export function useBoards(projectId?: number) {
  const [boards, setBoards] = useState<BoardInfo[]>([]);
  const [currentBoard, setCurrentBoard] = useState<Board | null>(null);
  const [columns, setColumns] = useState<BoardColumn[]>([]);
  const [swimlanes, setSwimlanes] = useState<Swimlane[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // ============== Board Operations ==============

  const fetchBoardsByProject = useCallback(async (projId: number) => {
    setLoading(true);
    setError(null);
    try {
      const data = await boardService.getBoardsByProject(projId);
      setBoards(data);
      return data;
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "خطا در دریافت بردها";
      setError(message);
      toast.error(message);
      setBoards([]); // Only reset on error
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchBoardById = useCallback(async (id: number) => {
    setLoading(true);
    setError(null);
    try {
      const data = await boardService.getBoardById(id);
      setCurrentBoard(data);
      setColumns(data.columns || []);
      setSwimlanes(data.swimlanes || []);
      return data;
    } catch (err) {
      const message = err instanceof Error ? err.message : "خطا در دریافت برد";
      setError(message);
      toast.error(message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const createBoard = useCallback(async (data: CreateBoardDto) => {
    setLoading(true);
    try {
      const newBoard = await boardService.createBoard(data);
      toast.success("برد با موفقیت ایجاد شد");
      return newBoard;
    } catch (err) {
      const message = err instanceof Error ? err.message : "خطا در ایجاد برد";
      toast.error(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateBoard = useCallback(async (id: number, data: UpdateBoardDto) => {
    setLoading(true);
    try {
      const updated = await boardService.updateBoard(id, data);
      setCurrentBoard(updated);
      toast.success("برد با موفقیت ویرایش شد");
      return updated;
    } catch (err) {
      const message = err instanceof Error ? err.message : "خطا در ویرایش برد";
      toast.error(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteBoard = useCallback(async (id: number) => {
    setLoading(true);
    try {
      await boardService.deleteBoard(id);
      setBoards((prev) => prev.filter((b) => b.id !== id));
      toast.success("برد با موفقیت حذف شد");
    } catch (err) {
      const message = err instanceof Error ? err.message : "خطا در حذف برد";
      toast.error(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // ============== Column Operations ==============

  const fetchColumns = useCallback(async (boardId: number) => {
    try {
      const data = await boardService.getColumnsByBoard(boardId);
      setColumns(data);
      return data;
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "خطا در دریافت ستون‌ها";
      toast.error(message);
      return [];
    }
  }, []);

  const createColumn = useCallback(async (data: CreateColumnDto) => {
    try {
      const newColumn = await boardService.createColumn(data);
      setColumns((prev) =>
        [...prev, newColumn].sort((a, b) => a.order - b.order)
      );
      toast.success("ستون با موفقیت ایجاد شد");
      return newColumn;
    } catch (err) {
      const message = err instanceof Error ? err.message : "خطا در ایجاد ستون";
      toast.error(message);
      throw err;
    }
  }, []);

  const updateColumn = useCallback(
    async (id: number, data: UpdateColumnDto) => {
      try {
        const updated = await boardService.updateColumn(id, data);
        setColumns((prev) =>
          prev
            .map((c) => (c.id === id ? updated : c))
            .sort((a, b) => a.order - b.order)
        );
        toast.success("ستون با موفقیت ویرایش شد");
        return updated;
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "خطا در ویرایش ستون";
        toast.error(message);
        throw err;
      }
    },
    []
  );

  const deleteColumn = useCallback(async (id: number) => {
    try {
      await boardService.deleteColumn(id);
      setColumns((prev) => prev.filter((c) => c.id !== id));
      toast.success("ستون با موفقیت حذف شد");
    } catch (err) {
      const message = err instanceof Error ? err.message : "خطا در حذف ستون";
      toast.error(message);
      throw err;
    }
  }, []);

  const reorderColumns = useCallback(
    async (data: ReorderColumnsDto) => {
      try {
        await boardService.reorderColumns(data);
        // Re-fetch columns to get updated order
        await fetchColumns(data.boardId);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "خطا در ترتیب‌دهی ستون‌ها";
        toast.error(message);
        throw err;
      }
    },
    [fetchColumns]
  );

  // ============== Swimlane Operations ==============

  const fetchSwimlanes = useCallback(async (boardId: number) => {
    try {
      const data = await boardService.getSwimlanesByBoard(boardId);
      setSwimlanes(data);
      return data;
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "خطا در دریافت اسویملین‌ها";
      toast.error(message);
      return [];
    }
  }, []);

  const createSwimlane = useCallback(async (data: CreateSwimlaneDto) => {
    try {
      const newSwimlane = await boardService.createSwimlane(data);
      setSwimlanes((prev) =>
        [...prev, newSwimlane].sort((a, b) => a.order - b.order)
      );
      toast.success("اسویملین با موفقیت ایجاد شد");
      return newSwimlane;
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "خطا در ایجاد اسویملین";
      toast.error(message);
      throw err;
    }
  }, []);

  const updateSwimlane = useCallback(
    async (id: number, data: UpdateSwimlaneDto) => {
      try {
        const updated = await boardService.updateSwimlane(id, data);
        setSwimlanes((prev) =>
          prev
            .map((s) => (s.id === id ? updated : s))
            .sort((a, b) => a.order - b.order)
        );
        toast.success("اسویملین با موفقیت ویرایش شد");
        return updated;
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "خطا در ویرایش اسویملین";
        toast.error(message);
        throw err;
      }
    },
    []
  );

  const deleteSwimlane = useCallback(async (id: number) => {
    try {
      await boardService.deleteSwimlane(id);
      setSwimlanes((prev) => prev.filter((s) => s.id !== id));
      toast.success("اسویملین با موفقیت حذف شد");
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "خطا در حذف اسویملین";
      toast.error(message);
      throw err;
    }
  }, []);

  return {
    // State
    boards,
    currentBoard,
    columns,
    swimlanes,
    loading,
    error,

    // Board operations
    fetchBoardsByProject,
    fetchBoardById,
    createBoard,
    updateBoard,
    deleteBoard,
    setBoards,

    // Column operations
    fetchColumns,
    createColumn,
    updateColumn,
    deleteColumn,
    reorderColumns,
    setColumns,

    // Swimlane operations
    fetchSwimlanes,
    createSwimlane,
    updateSwimlane,
    deleteSwimlane,
    setSwimlanes,
  };
}
