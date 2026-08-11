import { createContext, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

import { useDueTasks } from "../hooks/useDueTasks";
import { loadJSON, saveJSON } from "../utils/storage";

export interface ToastItem {
  id: string;
  title: string;
  message: string;
  tone: "warning" | "danger";
}

interface NotificationContextType {
  toasts: ToastItem[];
  dismissToast: (id: string) => void;
}

export const NotificationContext = createContext<NotificationContextType | null>(null);

const SEEN_KEY = "ttm_seen_task_reminders";
const TOAST_LIFETIME_MS = 7000;

interface NotificationProviderProps {
  children: ReactNode;
}

export function NotificationProvider({ children }: NotificationProviderProps) {
  const dueTasks = useDueTasks();
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const seenIds = useRef<string[]>(loadJSON<string[]>(SEEN_KEY, []));

  useEffect(() => {
    const unseen = dueTasks.filter((info) => !seenIds.current.includes(info.task.id));

    if (unseen.length === 0) return;

    const newToasts: ToastItem[] = unseen.slice(0, 4).map((info) => ({
      id: info.task.id,
      title: info.isOverdue ? "Task overdue" : "Due date reminder",
      tone: info.isOverdue ? "danger" : "warning",
      message: info.isOverdue
        ? `"${info.task.title}" is past its due date.`
        : info.daysUntilDue === 0
        ? `"${info.task.title}" is due today.`
        : `"${info.task.title}" is due in ${info.daysUntilDue} day(s).`,
    }));

    setToasts((prev) => [...prev, ...newToasts]);

    seenIds.current = [...seenIds.current, ...unseen.map((info) => info.task.id)];
    saveJSON(SEEN_KEY, seenIds.current);

    newToasts.forEach((toast) => {
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== toast.id));
      }, TOAST_LIFETIME_MS);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dueTasks]);

  function dismissToast(id: string) {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <NotificationContext.Provider value={{ toasts, dismissToast }}>
      {children}
    </NotificationContext.Provider>
  );
}
