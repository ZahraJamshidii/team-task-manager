import ProjectCard from "./ProjectCard";

import { useApp } from "../../hooks/useApp";

function ProjectList() {
  const { state } = useApp();

  if (state.projects.length === 0) {
    return (
      <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-white p-10 text-center">
        <h2 className="text-xl font-semibold text-slate-700">
          No Projects Yet
        </h2>

        <p className="mt-2 text-slate-500">
          Create your first project to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6">
      {state.projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
        />
      ))}
    </div>
  );
}

export default ProjectList;