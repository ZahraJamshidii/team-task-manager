import { useParams } from "react-router-dom";

import PageContainer from "../../components/ui/PageContainer";
import { useApp } from "../../hooks/useApp";

import TaskForm from "../../components/tasks/TaskForm";

import TaskBoard from "../../components/tasks/TaskBoard.tsx";

function ProjectDetails() {
  const { projectId } = useParams();

  const { state } = useApp();

  const project = state.projects.find(
    (p) => p.id === projectId
  );

  if (!project) {
    return (
      <PageContainer>
        <h2 className="text-2xl font-bold text-red-500">
          Project not found
        </h2>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <div className="space-y-8">

        {/* Project Information */}

        <div className="rounded-2xl bg-white p-8 shadow-md">

          <h1 className="text-4xl font-bold text-slate-800">
            {project.title}
          </h1>

          <p className="mt-4 text-slate-600">
            {project.description}
          </p>

          <p className="mt-6 text-sm text-slate-500">
            Created: {project.createdAt}
          </p>

        </div>

        {/* Task Form */}

        <TaskForm />

        {/* Task Board */}

        <TaskBoard />

      </div>
    </PageContainer>
  );
}

export default ProjectDetails;