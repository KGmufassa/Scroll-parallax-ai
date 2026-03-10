import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary";
};

export function Button({ children, variant = "primary", className, ...props }: ButtonProps) {
  const variantClass =
    variant === "secondary"
      ? "bg-white text-slate-900 border border-slate-200"
      : "bg-primary text-slate-900";

  return (
    <button
      {...props}
      className={`inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-60 ${variantClass} ${className ?? ""}`.trim()}
    >
      {children}
    </button>
  );
}
