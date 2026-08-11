import type { SelectHTMLAttributes } from "react";

interface SelectProps
  extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
}

function Select({
  label,
  className = "",
  children,
  ...props
}: SelectProps) {
  return (
    <div className="space-y-2">

      {label && (
        <label className="block text-sm font-semibold text-slate-700">
          {label}
        </label>
      )}

      <select
        {...props}
        className={`
          w-full
          rounded-xl
          border
          border-slate-300
          bg-white
          px-4
          py-3
          text-slate-700
          outline-none
          transition
          focus:border-emerald-500
          focus:ring-2
          focus:ring-emerald-200
          ${className}
        `}
      >
        {children}
      </select>

    </div>
  );
}

export default Select;