import type { InputHTMLAttributes } from "react";

export const Input = ({ className = "", ...props }: InputHTMLAttributes<HTMLInputElement>) => {
  return (
    <input
      className={[
        "w-full rounded-xl border bg-[var(--bg-surface)] px-3.5 py-2.5",
        "text-sm text-slate-100 placeholder:text-slate-500",
        "outline-none transition-all duration-200",
        "border-[var(--border-default)]",
        "focus:border-cyan-500/50 focus:shadow-[0_0_0_3px_rgba(34,211,238,0.1),0_0_20px_rgba(34,211,238,0.05)]",
        className,
      ].join(" ")}
      {...props}
    />
  );
};
