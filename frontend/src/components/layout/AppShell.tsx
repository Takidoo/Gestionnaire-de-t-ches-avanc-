import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Button } from "../ui/Button";
import { FolderKanban, LayoutDashboard, LogOut, Zap } from "lucide-react";

export const AppShell = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[272px_1fr]">
      {/* ── Sidebar ── */}
      <aside className="relative flex flex-col border-b bg-[var(--bg-raised)] lg:border-b-0 lg:border-r" style={{ borderColor: "var(--border-default)" }}>
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-20 -top-20 h-60 w-60 rounded-full bg-cyan-500/[0.07] blur-3xl" />
          <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-indigo-500/[0.05] blur-3xl" />
        </div>

        <div className="relative flex-1 px-4 py-5">
          <Link to="/dashboard" className="mb-8 flex items-center gap-2.5 px-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-b from-cyan-400 to-cyan-600 shadow-lg shadow-cyan-500/20">
              <FolderKanban size={16} className="text-white" />
            </div>
            <span className="text-[15px] font-semibold text-white">TaskFlow</span>
          </Link>

          <p className="mb-3 px-2 text-[11px] font-medium uppercase tracking-widest text-slate-500">
            Navigation
          </p>

          <nav className="space-y-1">
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                [
                  "flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-white/[0.07] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                    : "text-slate-400 hover:bg-white/[0.04] hover:text-slate-200",
                ].join(" ")
              }
            >
              <LayoutDashboard size={16} />
              Dashboard
            </NavLink>
          </nav>
        </div>

        <div className="relative border-t px-4 py-4" style={{ borderColor: "var(--border-default)" }}>
          <div className="rounded-xl border bg-gradient-to-br from-indigo-500/[0.08] to-cyan-500/[0.04] p-3" style={{ borderColor: "var(--border-default)" }}>
            <div className="flex items-center gap-2 text-xs font-medium text-indigo-300">
              <Zap size={13} />
              Pro workspace
            </div>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
              Premium focused workflow for teams.
            </p>
          </div>
        </div>
      </aside>

      {/* ── Main ── */}
      <section className="flex min-w-0 flex-col">
        <header
          className="sticky top-0 z-20 border-b backdrop-blur-xl"
          style={{
            borderColor: "var(--border-default)",
            backgroundColor: "rgba(5, 6, 8, 0.8)",
          }}
        >
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-3">
            <div className="hidden items-center gap-2 rounded-xl border bg-[var(--bg-surface)] px-3.5 py-2 text-sm text-slate-500 md:flex md:min-w-[300px]" style={{ borderColor: "var(--border-default)" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              Search...
              <kbd className="ml-auto rounded border border-slate-700 bg-slate-800 px-1.5 py-0.5 text-[10px] text-slate-500">
                /
              </kbd>
            </div>
            <div className="ml-auto">
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut size={14} />
                Sign out
              </Button>
            </div>
          </div>
        </header>

        <main className="flex-1">
          <div className="mx-auto w-full max-w-6xl px-6 py-8">
            <Outlet />
          </div>
        </main>
      </section>
    </div>
  );
};
