import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

import Input from "../ui/Input";
import Button from "../ui/Button";
import Select from "../ui/Select";

import { useApp } from "../../hooks/useApp";
import type {
  Priority,
  Status,
} from "../../types";

function TaskForm() {
  const { projectId } = useParams();

  const { state, dispatch } = useApp();

  const editingTask = state.editingTask;

  const [title, setTitle] = useState("");

  const [description, setDescription] =
    useState("");

const [priority, setPriority] =
  useState<Priority>("medium");

const [status, setStatus] =
  useState<Status>("todo");

  const [memberId, setMemberId] =
    useState("");

  const [dueDate, setDueDate] =
    useState("");

    
useEffect(() => {
  if (!editingTask) return;

  setTitle(editingTask.title);
  setDescription(editingTask.description);
  setPriority(editingTask.priority);
  setStatus(editingTask.status);
  setMemberId(editingTask.memberId);
  setDueDate(editingTask.dueDate);

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}, [editingTask]);

  function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    if (!title.trim()) return;

if (editingTask) {
  dispatch({
    type: "UPDATE_TASK",
    payload: {
      ...editingTask,
      title,
      description,
      priority,
      status,
      memberId,
      dueDate,
    },
  });

  dispatch({
    type: "SET_EDITING_TASK",
    payload: null,
  });
} else {
  dispatch({
    type: "ADD_TASK",
    payload: {
      id: crypto.randomUUID(),
      title,
      description,
      priority,
      status,
      dueDate,
      memberId,
      projectId: projectId ?? "",
    },
  });
}

    setTitle("");
    setDescription("");
    setPriority("medium");
    setStatus("todo");
    setMemberId("");
    setDueDate("");
  }

  return (
    <form
    id="task-form"
    onSubmit={handleSubmit}
    className="space-y-6 rounded-2xl bg-white p-8 shadow-md"
    >
      <h2 className="text-2xl font-bold text-slate-800">
        {editingTask
            ? "Edit Task"
            : "Create New Task"}
      </h2>

      <Input
        label="Task Title"
        placeholder="Enter task title..."
        value={title}
        onChange={(e) =>
          setTitle(e.target.value)
        }
      />

      <div>

        <label className="mb-2 block text-sm font-semibold text-slate-700">
          Description
        </label>

        <textarea
          className="w-full rounded-xl border border-slate-300 p-3 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
          rows={4}
          placeholder="Task description..."
          value={description}
          onChange={(e) =>
            setDescription(e.target.value)
          }
        />

      </div>

      <div className="grid gap-5 md:grid-cols-2">

        <Select
          label="Priority"
          value={priority}
          onChange={(e) =>
             setPriority(e.target.value as Priority)
          }
        >
          <option value="low">🟢 Low</option>
          <option value="medium">🟡 Medium</option>
          <option value="high">🔴 High</option>
        </Select>

        <Select
          label="Status"
          value={status}
          onChange={(e) =>
           setStatus(e.target.value as Status)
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

      <div className="grid gap-5 md:grid-cols-2">

        <Select
          label="Assign Member"
          value={memberId}
          onChange={(e) =>
            setMemberId(e.target.value)
          }
        >
          <option value="">
            Select member...
          </option>

          {state.members.map((member) => (
            <option
              key={member.id}
              value={member.id}
            >
              {member.name}
            </option>
          ))}
        </Select>

        <Input
          label="Due Date"
          type="date"
          value={dueDate}
          onChange={(e) =>
            setDueDate(e.target.value)
          }
        />

      </div>

      <Button
        type="submit"
        variant="success"
        className="w-full"
      >
       {editingTask
            ? "Update Task"
            : "+ Add Task"}
      </Button>

      {editingTask && (
  <Button
    type="button"
    variant="danger"
    className="w-full"
    onClick={() => {
      dispatch({
        type: "SET_EDITING_TASK",
        payload: null,
      });

      setTitle("");
      setDescription("");
      setPriority("medium");
      setStatus("todo");
      setMemberId("");
      setDueDate("");
    }}
  >
    Cancel
  </Button>
)}

    </form>
  );
}

export default TaskForm;