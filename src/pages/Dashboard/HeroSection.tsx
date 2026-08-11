import { Link } from "react-router-dom";

function HeroSection() {
  return (
    <section className="rounded-3xl bg-linear-to-r from-emerald-500 via-teal-500 to-cyan-500 p-10 text-white shadow-xl">

      <h1 className="text-5xl font-bold">
        Team Task Manager
      </h1>

      <p className="mt-4 text-lg text-emerald-50 max-w-2xl">
        Organize projects, manage your team and track tasks
        in one place.
      </p>

      <Link
        to="/projects"
        className="inline-block mt-8 px-6 py-3 rounded-xl bg-white text-emerald-600 font-semibold hover:scale-105 transition"
      >
        Create Project
      </Link>

    </section>
  );
}

export default HeroSection;