import { Link } from "react-router-dom";

function QuickActions() {
  return (
    <section>

      <h2 className="text-2xl font-bold mb-6">

        Quick Actions

      </h2>

      <div className="grid md:grid-cols-3 gap-6">

        <Link
          to="/members"
          className="bg-white rounded-2xl shadow p-6 hover:shadow-xl transition"
        >
          👥

          <h3 className="font-semibold mt-4">

            Add Member

          </h3>

          <p className="text-gray-500 mt-2">

            Manage your team members.

          </p>

        </Link>

        <Link
          to="/projects"
          className="bg-white rounded-2xl shadow p-6 hover:shadow-xl transition"
        >
          📁

          <h3 className="font-semibold mt-4">

            Create Project

          </h3>

          <p className="text-gray-500 mt-2">

            Start a new project.

          </p>

        </Link>

        <Link
          to="/tasks"
          className="bg-white rounded-2xl shadow p-6 hover:shadow-xl transition"
        >
          📋

          <h3 className="font-semibold mt-4">

            Add Task

          </h3>

          <p className="text-gray-500 mt-2">

            Create a task for your project.

          </p>

        </Link>

      </div>

    </section>
  );
}

export default QuickActions;