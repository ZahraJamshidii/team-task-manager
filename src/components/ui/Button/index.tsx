import type {
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

type Variant =
  | "primary"
  | "success"
  | "warning"
  | "danger"
  | "secondary";

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: Variant;
}

const variants = {
  primary:
    "bg-blue-600 hover:bg-blue-700 text-white",

  success:
    "bg-emerald-500 hover:bg-emerald-600 text-white",

  warning:
    "bg-amber-500 hover:bg-amber-600 text-white",

  danger:
    "bg-rose-500 hover:bg-rose-600 text-white",

    secondary:
    "bg-slate-200 hover:bg-slate-300 text-slate-700",
};

function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      className={`
        px-4
        py-2
        rounded-xl
        font-medium
        shadow-sm
        transition-all
        duration-200
        hover:scale-105
        active:scale-95
        cursor-pointer
        ${variants[variant]}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;