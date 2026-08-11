import type { InputHTMLAttributes } from "react";

interface InputProps
  extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

function Input({
  label,
  className = "",
  ...props
}: InputProps) {
  return (
    <div className="space-y-2">

      {label && (
        <label className="block text-sm font-semibold text-slate-700">
          {label}
        </label>
      )}

      <input
        {...props}
        className={`
          w-full
          rounded-xl
          border
          border-slate-300
          bg-slate-50
          px-4
          py-3
          text-slate-800
          placeholder:text-slate-400
          outline-none
          transition-all
          duration-200
          focus:bg-white
          focus:border-emerald-400
          focus:ring-4
          focus:ring-emerald-100
          ${className}
        `}
      />

    </div>
  );
}

export default Input;