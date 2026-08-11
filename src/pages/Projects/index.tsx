import PageContainer from "../../components/ui/PageContainer";

import ProjectForm from "../../components/projects/ProjectForm";
import ProjectList from "../../components/projects/ProjectList";

function Projects() {
  return (
    <PageContainer>

      <div className="space-y-8">

        <div>
          <h1 className="text-4xl font-bold text-slate-800">
            Projects
          </h1>

          <p className="mt-2 text-slate-500">
            Manage all your team projects.
          </p>
        </div>

        <ProjectForm />

        <ProjectList />

      </div>

    </PageContainer>
  );
}

export default Projects;