import { useEffect, useState } from "react";

import Button from "../ui/Button";
import Input from "../ui/Input";

import { useApp } from "../../hooks/useApp";

function ProjectForm() {
  const {
    state: { editingProject },
    dispatch,
  } = useApp();

  const [title, setTitle] = useState("");
  const [description, setDescription] =
    useState("");

  useEffect(() => {
    if (editingProject) {
      setTitle(editingProject.title);
      setDescription(
        editingProject.description
      );
    } else {
      setTitle("");
      setDescription("");
    }
  }, [editingProject]);

  function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    if (!title.trim()) return;

    if (editingProject) {
      dispatch({
        type: "UPDATE_PROJECT",
        payload: {
          ...editingProject,
          title,
          description,
        },
      });

      dispatch({
        type: "SET_EDITING_PROJECT",
        payload: null,
      });
    } else {
      dispatch({
        type: "ADD_PROJECT",
        payload: {
          id: crypto.randomUUID(),
          title,
          description,
          createdAt:
            new Date().toLocaleDateString(),
        },
      });
    }

    setTitle("");
    setDescription("");
  }

  function handleCancel() {
    dispatch({
      type: "SET_EDITING_PROJECT",
      payload: null,
    });

    setTitle("");
    setDescription("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl bg-white p-6 shadow-md"
    >
      <h2 className="text-2xl font-bold text-slate-800">
        {editingProject
          ? "Edit Project"
          : "Create New Project"}
      </h2>

      <Input
        placeholder="Project title"
        value={title}
        onChange={(e) =>
          setTitle(e.target.value)
        }
      />

      <textarea
        className="w-full rounded-xl border border-slate-300 p-3 outline-none transition focus:border-emerald-500"
        rows={4}
        placeholder="Project description"
        value={description}
        onChange={(e) =>
          setDescription(e.target.value)
        }
      />

      <div className="flex gap-3">
        <Button
          type="submit"
          variant="success"
          className="flex-1"
        >
          {editingProject
            ? "Update Project"
            : "Create Project"}
        </Button>

        {editingProject && (
          <Button
            type="button"
            variant="secondary"
            onClick={handleCancel}
          >
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}

export default ProjectForm;