import { useState } from "react";
import { useParams } from "react-router-dom";

import { useApp } from "../../hooks/useApp";
import TaskColumn from "./TaskColumn";

import TaskFilters from "./TaskFilters";

import TaskCard from "./TaskCard";

import type {
  Status,
  Priority,
} from "../../types";

function TaskBoard() {
  const { projectId } = useParams();

  const { state } = useApp();

  // Search
  const [search, setSearch] = useState("");

  // Filters
  const [status, setStatus] =
    useState<Status | "">("");

  const [priority, setPriority] =
    useState<Priority | "">("");

  const [memberId, setMemberId] =
    useState("");

  const [fromDate, setFromDate] =
    useState("");

  const [toDate, setToDate] =
    useState("");

  // تمام Taskهای پروژه جاری
  const projectTasks = state.tasks.filter(
    (task) => task.projectId === projectId
  );

  // اعمال تمام فیلترها
  const filteredTasks = projectTasks.filter(
    (task) => {
      const matchesSearch =
        task.title
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesStatus =
        status === "" ||
        task.status === status;

      const matchesPriority =
        priority === "" ||
        task.priority === priority;

      const matchesMember =
        memberId === "" ||
        task.memberId === memberId;

      const matchesFromDate =
        fromDate === "" ||
        task.dueDate >= fromDate;

      const matchesToDate =
        toDate === "" ||
        task.dueDate <= toDate;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesPriority &&
        matchesMember &&
        matchesFromDate &&
        matchesToDate
      );
    }
  );

  // تقسیم Taskها بر اساس Status
  const todoTasks = filteredTasks.filter(
    (task) => task.status === "todo"
  );

  const inProgressTasks =
    filteredTasks.filter(
      (task) =>
        task.status === "in-progress"
    );

  const doneTasks = filteredTasks.filter(
    (task) => task.status === "done"
  );

  return (
    <div className="space-y-6">

      <TaskFilters
        search={search}
        setSearch={setSearch}

        status={status}
        setStatus={setStatus}

        priority={priority}
        setPriority={setPriority}

        memberId={memberId}
        setMemberId={setMemberId}

        fromDate={fromDate}
        setFromDate={setFromDate}

        toDate={toDate}
        setToDate={setToDate}

        members={state.members}
      />

      <div className="grid gap-6 lg:grid-cols-3">

        <TaskColumn
          title={`🟡 Todo (${todoTasks.length})`}
        >
          {todoTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
            />
          ))}
        </TaskColumn>

        <TaskColumn
          title={`🔵 In Progress (${inProgressTasks.length})`}
        >
          {inProgressTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
            />
          ))}
        </TaskColumn>

        <TaskColumn
          title={`🟢 Done (${doneTasks.length})`}
        >
          {doneTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
            />
          ))}
        </TaskColumn>

      </div>

    </div>
  );
}

export default TaskBoard;