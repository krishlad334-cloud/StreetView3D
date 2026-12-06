"use client";

import { Loader2, Lock } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { loginAdminRequest, setStoredToken } from "@/src/lib/api";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await loginAdminRequest(email, password);
      setStoredToken(res.data.token);
      router.replace("/admin");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0D1117] px-6 text-[#F7F8FA]">
      <div className="w-full max-w-md border border-[#C86D44]/30 bg-[#161B22] p-8 md:p-10">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center border border-[#C86D44]/65">
            <Lock className="h-4 w-4 text-[#C86D44]" />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#C86D44]">
              StreetView • Devang Mistry
            </p>
            <h1 className="font-serif-display text-2xl font-light text-[#F7F8FA]">
              Studio Admin Portal
            </h1>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label className="mb-2 block text-[11px] uppercase tracking-[0.2em] text-[#CBD5E1]">
              Admin Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@streetview.studio"
              className="w-full border border-white/15 bg-[#0D1117] px-4 py-3 text-sm text-[#F7F8FA] outline-none focus:border-[#C86D44]"
            />
          </div>

          <div>
            <label className="mb-2 block text-[11px] uppercase tracking-[0.2em] text-[#CBD5E1]">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full border border-white/15 bg-[#0D1117] px-4 py-3 text-sm text-[#F7F8FA] outline-none focus:border-[#C86D44]"
            />
          </div>

          {error && (
            <p className="border border-red-500/40 bg-red-950/40 px-3 py-2 text-xs text-red-300">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 bg-[#C86D44] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.24em] text-[#0D1117] transition-colors hover:bg-[#DC8762] disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Authenticating...
              </>
            ) : (
              "Sign In"
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setEmail("admin@streetview.studio");
              setPassword("StreetView!2026");
            }}
            className="w-full border border-white/15 px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-[#CBD5E1] hover:border-[#C86D44]"
          >
            Fill Studio Credentials
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="text-xs uppercase tracking-[0.2em] text-[#94A3B8] hover:text-[#C86D44]"
          >
            Return to Public Site
          </Link>
        </div>
      </div>
    </div>
  );
}
