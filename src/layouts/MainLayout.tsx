import { Navigate, Outlet } from "react-router-dom";

import Navbar from "../components/common/Navbar";
import ToastContainer from "../components/common/ToastContainer";
import { useAuth } from "../hooks/useAuth";

function MainLayout() {
  const { currentUser } = useAuth();

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen bg-slate-100">

      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-8">

        <Outlet />

      </main>

      <ToastContainer />

    </div>
  );
}

export default MainLayout;
