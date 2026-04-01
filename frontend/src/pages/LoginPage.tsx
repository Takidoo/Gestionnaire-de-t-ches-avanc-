import { Link, useNavigate } from "react-router-dom";
import { AuthForm } from "../components/forms/AuthForm";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";
import { FolderKanban } from "lucide-react";

export const LoginPage = () => {
  const { login, loading } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleLogin = async (values: { email: string; password: string; username?: string }) => {
    try {
      setError(null);
      await login(values.email, values.password);
      navigate("/dashboard");
    } catch {
      setError("Invalid credentials.");
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center px-4">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/[0.07] blur-[100px]" />
      </div>

      <div className="relative w-full max-w-sm space-y-8">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-b from-cyan-400 to-cyan-600 shadow-lg shadow-cyan-500/20">
            <FolderKanban size={22} className="text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-white">Welcome back</h1>
            <p className="text-secondary mt-1">Sign in to continue to TaskFlow.</p>
          </div>
        </div>

        {error && <p className="alert-error">{error}</p>}

        <AuthForm mode="login" loading={loading} onSubmit={handleLogin} />

        <p className="text-center text-xs text-slate-500">
          Don't have an account?{" "}
          <Link to="/register" className="font-medium text-cyan-400 transition hover:text-cyan-300">
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
};
