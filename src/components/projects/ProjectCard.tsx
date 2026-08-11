import { Folder, Calendar, Pencil, Trash2 } from "lucide-react";

import Button from "../ui/Button";

import { useApp } from "../../hooks/useApp";

import type { Project } from "../../types";

import { useNavigate } from "react-router-dom";

interface Props {
  project: Project;
}

function ProjectCard({ project }: Props) {
  const { dispatch } = useApp();
  const navigate = useNavigate();

  function handleDelete() {
    dispatch({
      type: "DELETE_PROJECT",
      payload: project.id,
    });
  }

function handleEdit() {
  dispatch({
    type: "SET_EDITING_PROJECT",
    payload: project,
  });

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

  return (
    <div className="rounded-2xl bg-white shadow-md hover:shadow-lg transition p-6">

      <div className="flex justify-between items-start">

        <div>

          <div className="flex items-center gap-2">

            <Folder
              size={22}
              className="text-emerald-600"
            />

            <h3 className="text-xl font-bold">
              {project.title}
            </h3>

          </div>

          <p className="mt-3 text-slate-600">
            {project.description}
          </p>

          <div className="flex items-center gap-2 mt-5 text-sm text-slate-500">

            <Calendar size={16} />

            {project.createdAt}

          </div>

        </div>

        <div className="flex gap-2">

          <Button
            variant="warning"
            onClick={handleEdit}
          >
            <Pencil size={18} />
          </Button>

          <Button
            variant="danger"
            onClick={handleDelete}
          >
            <Trash2 size={18} />
          </Button>

          <Button
            variant="primary"
            onClick={() =>
                navigate(`/projects/${project.id}`)
            }
            >
            Open Project
          </Button>

        </div>

      </div>

    </div>
  );
}

export default ProjectCard;