import {
  Calendar,
  Pencil,
  Trash2,
  User,
} from "lucide-react";

import Button from "../ui/Button";
import Select from "../ui/Select";

import { useApp } from "../../hooks/useApp";

import type {
  Task,
  Status,
} from "../../types";

interface TaskCardProps {
  task: Task;
}

function TaskCard({
  task,
}: TaskCardProps) {
  const { state, dispatch } = useApp();

  const member = state.members.find(
    (m) => m.id === task.memberId
  );

  function handleStatusChange(
    status: Status
  ) {
    dispatch({
      type: "UPDATE_TASK",
      payload: {
        ...task,
        status,
      },
    });
  }

  function handleEdit() {
    dispatch({
      type: "SET_EDITING_TASK",
      payload: task,
    });

    document
      .getElementById("task-form")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  }

  function handleDelete() {
    dispatch({
      type: "DELETE_TASK",
      payload: task.id,
    });
  }

  function getPriorityBadge() {
    switch (task.priority) {
      case "high":
        return "bg-red-100 text-red-700 border-red-200";

      case "medium":
        return "bg-orange-100 text-orange-700 border-orange-200";

      case "low":
        return "bg-emerald-100 text-emerald-700 border-emerald-200";

      default:
        return "bg-slate-100 text-slate-700 border-slate-200";
    }
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

      <div className="flex items-start justify-between gap-3">

        <div className="flex-1">

          <h3 className="text-lg font-bold text-slate-800">
            {task.title}
          </h3>

          {task.description && (
            <p className="mt-2 text-sm text-slate-600">
              {task.description}
            </p>
          )}

        </div>

        <span
          className={`rounded-full border px-3 py-1 text-xs font-semibold ${getPriorityBadge()}`}
        >
          {task.priority.toUpperCase()}
        </span>

      </div>

      <div className="mt-5 space-y-3">

        <div className="flex items-center gap-2 text-sm text-slate-600">

          <User
            size={16}
            className="text-slate-400"
          />

          <span>
            {member
              ? member.name
              : "Unassigned"}
          </span>

        </div>

        <div className="flex items-center gap-2 text-sm text-slate-600">

          <Calendar
            size={16}
            className="text-slate-400"
          />

          <span>
            {task.dueDate || "No due date"}
          </span>

        </div>

      </div>

      <div className="mt-5">

        <Select
          label="Status"
          value={task.status}
          onChange={(e) =>
            handleStatusChange(
              e.target.value as Status
            )
          }
        >
          <option value="todo">
            Todo
          </option>

          <option value="in-progress">
            In Progress
          </option>

          <option value="done">
            Done
          </option>

        </Select>

      </div>

      <div className="mt-5 flex gap-3">

        <Button
          variant="warning"
          onClick={handleEdit}
          className="flex-1"
        >
          <Pencil size={16} />

          Edit
        </Button>

        <Button
          variant="danger"
          onClick={handleDelete}
          className="flex-1"
        >
          <Trash2 size={16} />

          Delete
        </Button>

      </div>

    </div>
  );
}

export default TaskCard;