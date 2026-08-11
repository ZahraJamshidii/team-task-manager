import { useMemo } from "react";

import { useApp } from "./useApp";
import type { Task } from "../types";

export interface DueInfo {
  task: Task;
  daysUntilDue: number;
  isOverdue: boolean;
}

const REMINDER_WINDOW_DAYS = 2;

function daysUntil(dateStr: string): number {
  const due = new Date(`${dateStr}T00:00:00`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round((due.getTime() - today.getTime()) / 86400000);
}

// Tasks that are not done yet, have a due date, and are either overdue
// or due within REMINDER_WINDOW_DAYS days from today.
export function useDueTasks(): DueInfo[] {
  const { state } = useApp();

  return useMemo(() => {
    return state.tasks
      .filter((task): task is Task => task.status !== "done" && Boolean(task.dueDate))
      .map((task) => {
        const daysUntilDue = daysUntil(task.dueDate);
        return { task, daysUntilDue, isOverdue: daysUntilDue < 0 };
      })
      .filter((info) => info.daysUntilDue <= REMINDER_WINDOW_DAYS)
      .sort((a, b) => a.daysUntilDue - b.daysUntilDue);
  }, [state.tasks]);
}
