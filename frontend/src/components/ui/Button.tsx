import type { ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "secondary" | "danger" | "ghost";
type ButtonSize = "sm" | "md";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: [
    "bg-gradient-to-b from-cyan-400 to-cyan-600 text-white",
    "shadow-[0_1px_2px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.2)]",
    "hover:from-cyan-300 hover:to-cyan-500 hover:shadow-[0_0_24px_rgba(34,211,238,0.25),0_2px_8px_rgba(0,0,0,0.3)]",
  ].join(" "),
  secondary: [
    "bg-[var(--bg-surface)] text-slate-200 border",
    "shadow-[0_1px_2px_rgba(0,0,0,0.2)]",
    "hover:bg-[var(--bg-muted)] hover:text-white hover:border-[var(--border-strong)]",
  ].join(" "),
  danger: [
    "bg-rose-500/10 text-rose-300 border border-rose-500/20",
    "hover:bg-rose-500/20 hover:border-rose-500/40 hover:text-rose-200",
  ].join(" "),
  ghost: [
    "text-slate-400 hover:text-white hover:bg-white/5",
  ].join(" "),
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-xs gap-1.5 rounded-lg",
  md: "h-9 px-4 text-sm gap-2 rounded-xl",
};

export const Button = ({
  className = "",
  variant = "primary",
  size = "md",
  ...props
}: Props) => {
  return (
    <button
      className={[
        "inline-flex items-center justify-center font-medium",
        "transition-all duration-200 ease-out",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-base)]",
        "disabled:pointer-events-none disabled:opacity-40",
        "active:scale-[0.97]",
        sizeStyles[size],
        variantStyles[variant],
        className,
      ].join(" ")}
      {...props}
    />
  );
};
