import type { ReactNode } from "react";

interface TaskColumnProps {
  title: string;
  children: ReactNode;
}

function TaskColumn({
  title,
  children,
}: TaskColumnProps) {
  return (
    <div className="flex min-h-125 flex-col rounded-2xl bg-slate-100 p-4">

      <h2 className="mb-5 text-xl font-bold text-slate-700">
        {title}
      </h2>

      <div className="flex flex-1 flex-col gap-4">
        {children}
      </div>

    </div>
  );
}

export default TaskColumn;