import { Link } from "react-router-dom";
import { Calendar, User } from "lucide-react";

import PageContainer from "../../components/ui/PageContainer";
import { useApp } from "../../hooks/useApp";

function Tasks() {
  const { state } = useApp();

  const sortedTasks = [...state.tasks].sort((a, b) =>
    (a.dueDate || "").localeCompare(b.dueDate || "")
  );

  function projectTitle(projectId: string) {
    return state.projects.find((p) => p.id === projectId)?.title ?? "Unknown project";
  }

  function memberName(memberId: string) {
    return state.members.find((m) => m.id === memberId)?.name ?? "Unassigned";
  }

  function statusBadge(status: string) {
    if (status === "done") return "bg-emerald-100 text-emerald-700";
    if (status === "in-progress") return "bg-blue-100 text-blue-700";
    return "bg-slate-100 text-slate-700";
  }

  return (
    <PageContainer>
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold text-slate-800">All Tasks</h1>
          <p className="mt-2 text-slate-500">
            Every task across all of your projects.
          </p>
        </div>

        {sortedTasks.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-white p-10 text-center">
            <h2 className="text-xl font-semibold text-slate-700">No tasks yet</h2>
            <p className="mt-2 text-slate-500">
              Open a project and add your first task.
            </p>
          </div>
        ) : (
          <div className="grid gap-4">
            {sortedTasks.map((task) => (
              <Link
                key={task.id}
                to={`/projects/${task.projectId}`}
                className="flex items-center justify-between gap-4 rounded-2xl bg-white p-5 shadow-sm transition hover:shadow-md"
              >
                <div>
                  <p className="font-semibold text-slate-800">{task.title}</p>
                  <p className="mt-1 text-sm text-slate-500">
                    {projectTitle(task.projectId)}
                  </p>

                  <div className="mt-3 flex items-center gap-4 text-sm text-slate-500">
                    <span className="flex items-center gap-1">
                      <User size={14} /> {memberName(task.memberId)}
                    </span>

                    {task.dueDate && (
                      <span className="flex items-center gap-1">
                        <Calendar size={14} /> {task.dueDate}
                      </span>
                    )}
                  </div>
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${statusBadge(
                    task.status
                  )}`}
                >
                  {task.status}
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </PageContainer>
  );
}

export default Tasks;
