import { AlertTriangle, X } from "lucide-react";

import { useNotifications } from "../../hooks/useNotifications";

function ToastContainer() {
  const { toasts, dismissToast } = useNotifications();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 left-6 z-50 flex w-80 flex-col gap-3">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`flex items-start gap-3 rounded-2xl border-l-4 bg-white p-4 shadow-lg ${
            toast.tone === "danger" ? "border-rose-500" : "border-amber-500"
          }`}
        >
          <AlertTriangle
            size={18}
            className={
              toast.tone === "danger"
                ? "mt-0.5 text-rose-500"
                : "mt-0.5 text-amber-500"
            }
          />

          <div className="flex-1">
            <p className="text-sm font-semibold text-slate-800">{toast.title}</p>
            <p className="mt-1 text-sm text-slate-500">{toast.message}</p>
          </div>

          <button
            onClick={() => dismissToast(toast.id)}
            className="text-slate-400 transition hover:text-slate-600"
          >
            <X size={16} />
          </button>
        </div>
      ))}
    </div>
  );
}

export default ToastContainer;
