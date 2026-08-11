import type { ReactNode } from "react";

interface DashboardCardProps {
  title: string;
  value: number;
  color: string;
  icon: ReactNode;
}

function DashboardCard({
  title,
  value,
  color,
  icon,
}: DashboardCardProps) {
  return (
    <div className="bg-white rounded-3xl shadow-md hover:shadow-xl transition p-6 border">

      <div className="flex justify-between items-center">

        <div>

          <p className="text-gray-500">

            {title}

          </p>

          <h2 className="text-4xl font-bold mt-3">

            {value}

          </h2>

        </div>

        <div
          className={`w-16 h-16 rounded-2xl flex items-center justify-center text-white ${color}`}
        >
          {icon}
        </div>

      </div>

    </div>
  );
}

export default DashboardCard;