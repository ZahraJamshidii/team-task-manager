import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AlertTriangle, Bell } from "lucide-react";

import { useDueTasks } from "../../hooks/useDueTasks";
import { useApp } from "../../hooks/useApp";

function NotificationBell() {
  const dueTasks = useDueTasks();
  const { state } = useApp();
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function projectTitle(projectId: string) {
    return state.projects.find((p) => p.id === projectId)?.title ?? "Unknown project";
  }

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="relative rounded-xl border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-50"
        title="Task reminders"
      >
        <Bell size={20} />

        {dueTasks.length > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-xs font-bold text-white">
            {dueTasks.length}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 z-50 mt-2 max-h-96 w-80 overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-xl">
          <div className="border-b border-slate-100 px-4 py-3 font-semibold text-slate-800">
            Task reminders
          </div>

          {dueTasks.length === 0 ? (
            <p className="px-4 py-6 text-center text-sm text-slate-400">
              No tasks are due soon.
            </p>
          ) : (
            dueTasks.map(({ task, daysUntilDue, isOverdue }) => (
              <button
                key={task.id}
                onClick={() => {
                  setOpen(false);
                  navigate(`/projects/${task.projectId}`);
                }}
                className="flex w-full items-start gap-3 border-b border-slate-100 px-4 py-3 text-left transition hover:bg-slate-50"
              >
                <AlertTriangle
                  size={16}
                  className={isOverdue ? "mt-0.5 text-rose-500" : "mt-0.5 text-amber-500"}
                />

                <div>
                  <p className="text-sm font-medium text-slate-800">{task.title}</p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {projectTitle(task.projectId)} ·{" "}
                    {isOverdue
                      ? "Overdue"
                      : daysUntilDue === 0
                      ? "Due today"
                      : `Due in ${daysUntilDue} day(s)`}
                  </p>
                </div>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default NotificationBell;
