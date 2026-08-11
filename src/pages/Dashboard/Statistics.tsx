import {
  Users,
  FolderKanban,
  ListTodo,
} from "lucide-react";

import DashboardCard from "./DashboardCard";

import { useApp } from "../../hooks/useApp";

function Statistics() {
  const { state } = useApp();

  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-8">

      <DashboardCard
        title="Members"
        value={state.members.length}
        color="bg-emerald-500"
        icon={<Users />}
      />

      <DashboardCard
        title="Projects"
        value={state.projects.length}
        color="bg-blue-500"
        icon={<FolderKanban />}
      />

      <DashboardCard
        title="Tasks"
        value={state.tasks.length}
        color="bg-orange-500"
        icon={<ListTodo />}
      />

    </section>
  );
}

export default Statistics;