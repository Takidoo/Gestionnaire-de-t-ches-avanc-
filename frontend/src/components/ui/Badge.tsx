import type { ReactNode } from "react";

type BadgeVariant = "neutral" | "info" | "success" | "warning" | "danger";

interface Props {
  children: ReactNode;
  variant?: BadgeVariant;
  dot?: boolean;
}

const styles: Record<BadgeVariant, { bg: string; text: string; dot: string }> = {
  neutral: { bg: "bg-slate-500/10 border-slate-500/20", text: "text-slate-400", dot: "bg-slate-400" },
  info: { bg: "bg-cyan-500/10 border-cyan-500/20", text: "text-cyan-300", dot: "bg-cyan-400" },
  success: { bg: "bg-emerald-500/10 border-emerald-500/20", text: "text-emerald-300", dot: "bg-emerald-400" },
  warning: { bg: "bg-amber-500/10 border-amber-500/20", text: "text-amber-300", dot: "bg-amber-400" },
  danger: { bg: "bg-rose-500/10 border-rose-500/20", text: "text-rose-300", dot: "bg-rose-400" },
};

export const Badge = ({ children, variant = "neutral", dot = false }: Props) => {
  const s = styles[variant];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[11px] font-medium ${s.bg} ${s.text}`}
    >
      {dot && <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />}
      {children}
    </span>
  );
};
