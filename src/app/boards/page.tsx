"use client";

import { useEffect, useState, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { useBoards } from "@/src/hooks/useBoards";
import { getAllProjects } from "@/src/services/projectService";
import BoardView from "./components/BoardView";
import BoardHeader from "./components/BoardHeader";
import BoardSkeleton from "./components/BoardSkeleton";
import EmptyBoardState from "./components/EmptyBoardState";
import CreateBoardDialog from "./components/CreateBoardDialog";
import CreateColumnDialog from "./components/CreateColumnDialog";
import {
  Board,
  BoardColumn,
  CreateBoardDto,
  BoardType,
} from "@/src/types/board";

interface ProjectItem {
  id: number;
  title: string;
}

export default function BoardsPage() {
  const searchParams = useSearchParams();
  const projectId = searchParams.get("projectId");
  const boardId = searchParams.get("boardId");

  const {
    boards,
    columns,
    fetchBoardsByProject,
    fetchBoardById,
    fetchColumns,
    deleteColumn,
    createBoard,
    createColumn,
    loading,
  } = useBoards();

  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(
    projectId ? parseInt(projectId) : null
  );
  const [selectedBoard, setSelectedBoard] = useState<Board | null>(null);
  const [createDialogOpen, setCreateDialogOpen] = useState(() => {
    const openCreateParamInit = searchParams.get("openCreate");
    const projectIdParamInit = searchParams.get("projectId");
    return Boolean(openCreateParamInit && projectIdParamInit);
  });
  // const [loadingBoards, setLoadingBoards] = useState(false);

  // Track which project the current boards belong to
  // const currentProjectRef = useRef<number | null>(null);

  // Refs to prevent loops
  const initialLoadDone = useRef(false);

  const boardIdProcessed = useRef<string | null>(null);

  // Load projects on mount - only once
  useEffect(() => {
    if (!initialLoadDone.current) {
      initialLoadDone.current = true;
      getAllProjects().then(setProjects).catch(console.error);
    }
  }, []);

  // Read URL params for create-dialog initial name
  const boardNameParam = searchParams.get("boardName");

  // Create board dialog (always available when a project is selected)
  // Render here so `boardNameParam` is available for initial name
  const renderCreateBoardDialog = selectedProjectId ? (
    <CreateBoardDialog
      open={createDialogOpen}
      onOpenChange={(v) => setCreateDialogOpen(v)}
      projectId={selectedProjectId}
      initialName={boardNameParam ?? undefined}
      initialType={BoardType.Scrum}
      createBoard={async (data: CreateBoardDto) => {
        const newBoard = await createBoard(data);
        // Refresh boards list and select created board after fetch completes
        await fetchBoardsByProject(selectedProjectId);
        // Find the new board in the refreshed list (by id or name)
        if (newBoard) {
          // Try to find by id (if available), otherwise fallback to last board
          const found = boards.find((b) => b.id === newBoard.id) || newBoard;
          setSelectedBoard(found);
        }
        return newBoard;
      }}
      onCreated={async (board) => {
        // After dialog closes, ensure selectedBoard is set and boards are up to date
        await fetchBoardsByProject(selectedProjectId);
        if (board) {
          const found = boards.find((b) => b.id === board.id) || board;
          setSelectedBoard(found);
        }
      }}
    />
  ) : null;

  // Load boards when project changes
  useEffect(() => {
    if (selectedProjectId) {
      fetchBoardsByProject(selectedProjectId);
    }
  }, [selectedProjectId, fetchBoardsByProject]);

  // Load columns when board changes
  useEffect(() => {
    if (selectedBoard) {
      fetchColumns(selectedBoard.id);
    }
  }, [selectedBoard, fetchColumns]);

  // Load specific board if boardId is provided - only once per boardId
  useEffect(() => {
    if (boardId && boardIdProcessed.current !== boardId) {
      boardIdProcessed.current = boardId;
      fetchBoardById(parseInt(boardId)).then((board) => {
        if (board) {
          setSelectedBoard(board);
          setSelectedProjectId(board.projectId);
        }
      });
    }
  }, [boardId, fetchBoardById]);

  // Select first board if none selected - only after loading is done
  useEffect(() => {
    if (boards.length > 0 && !selectedBoard && !boardId && selectedProjectId) {
      fetchBoardById(boards[0].id).then((board) => {
        if (board && board.projectId === selectedProjectId) {
          setSelectedBoard(board);
        }
      });
    }
  }, [boards, selectedBoard, boardId, selectedProjectId, fetchBoardById]);

  const handleBoardChange = async (id: number) => {
    const board = await fetchBoardById(id);
    if (board) setSelectedBoard(board);
  };

  // Project selection removed from header; keep function available if needed later

  const handleEditColumn = (column: BoardColumn) => {
    // TODO: Open column edit modal
    console.log("Edit column:", column);
  };

  const handleDeleteColumn = async (columnId: number) => {
    await deleteColumn(columnId);
  };

  const handleCreateColumn = () => {
    if (!selectedBoard) return;
    setCreateColumnOpen(true);
  };

  const [createColumnOpen, setCreateColumnOpen] = useState(false);

  const handleCreateBoard = () => {
    if (!selectedProjectId) return;
    setCreateDialogOpen(true);
  };

  if (loading && !selectedBoard) {
    return <BoardSkeleton />;
  }

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] overflow-hidden bg-linear-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 relative">
      {/* Ambient Background Gradients */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-indigo-200/20 dark:bg-indigo-900/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-200/20 dark:bg-purple-900/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Header */}
      <BoardHeader
        selectedProjectTitle={
          projects.find((p) => p.id === selectedProjectId)?.title
        }
        boards={boards}
        selectedBoard={selectedBoard}
        onBoardChange={handleBoardChange}
        onCreateBoard={() => setCreateDialogOpen(true)}
      />

      {/* Board Content */}
      {/*
        Board selection UI commented out per request.
        Original branches rendering EmptyBoardState and the project/board selection
        have been disabled. Only render BoardView when a board is selected.
      */}
      {selectedBoard ? (
        <BoardView
          board={selectedBoard}
          columns={columns}
          onEditColumn={handleEditColumn}
          onDeleteColumn={handleDeleteColumn}
          onCreateColumn={handleCreateColumn}
        />
      ) : null}

      {selectedBoard && (
        <CreateColumnDialog
          open={createColumnOpen}
          onOpenChange={(v) => setCreateColumnOpen(v)}
          boardId={selectedBoard.id}
          columnsCount={columns.length}
          createColumn={createColumn}
          onCreated={async () => {
            await fetchColumns(selectedBoard.id);
          }}
        />
      )}

      {/* Global create board dialog */}
      {renderCreateBoardDialog}
    </div>
  );
}
