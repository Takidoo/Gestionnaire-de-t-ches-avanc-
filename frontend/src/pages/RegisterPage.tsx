import { Link, useNavigate } from "react-router-dom";
import { AuthForm } from "../components/forms/AuthForm";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";
import { Sparkles } from "lucide-react";

export const RegisterPage = () => {
  const { register, loading } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleRegister = async (values: { email: string; password: string; username?: string }) => {
    try {
      if (!values.username) {
        setError("Username is required.");
        return;
      }
      setError(null);
      await register(values.email, values.password, values.username);
      navigate("/dashboard");
    } catch {
      setError("Unable to create your account.");
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center px-4">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/[0.07] blur-[100px]" />
      </div>

      <div className="relative w-full max-w-sm space-y-8">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-b from-indigo-400 to-indigo-600 shadow-lg shadow-indigo-500/20">
            <Sparkles size={22} className="text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-white">Create your account</h1>
            <p className="text-secondary mt-1">Start organizing projects with TaskFlow.</p>
          </div>
        </div>

        {error && <p className="alert-error">{error}</p>}

        <AuthForm mode="register" loading={loading} onSubmit={handleRegister} />

        <p className="text-center text-xs text-slate-500">
          Already have an account?{" "}
          <Link to="/login" className="font-medium text-cyan-400 transition hover:text-cyan-300">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};
