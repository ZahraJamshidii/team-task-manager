import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
}

function Card({
  children,
}: CardProps) {
  return (
    <div
    className="
        bg-white
        rounded-2xl
        border
        border-slate-200
        shadow-md
        hover:shadow-lg
        transition
        duration-300
        p-6
    "
    >
      {children}
    </div>
  );
}

export default Card;