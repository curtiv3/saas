"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setLoading(true);
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false
    });

    if (result?.error) {
      setError("Invalid email or password.");
      setLoading(false);
      return;
    }
    router.push("/dashboard");
  }

  return (
    <div className="mx-auto max-w-md space-y-6">
      <h1 className="text-3xl font-semibold text-white">Log in to SpecGuard</h1>
      <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
        <div className="space-y-2">
          <label className="text-sm text-slate-300">Email</label>
          <input
            name="email"
            type="email"
            required
            className="w-full rounded border border-slate-700 bg-slate-950 px-3 py-2 text-white"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm text-slate-300">Password</label>
          <input
            name="password"
            type="password"
            required
            className="w-full rounded border border-slate-700 bg-slate-950 px-3 py-2 text-white"
          />
        </div>
        {error && <p className="text-sm text-red-400">{error}</p>}
        <button
          type="submit"
          className="w-full rounded bg-indigo-500 px-4 py-2 text-white disabled:opacity-70"
          disabled={loading}
        >
          {loading ? "Signing in..." : "Log in"}
        </button>
      </form>
      <p className="text-sm text-slate-400">
        Need an account?{" "}
        <Link href="/register" className="text-indigo-400">
          Sign up
        </Link>
      </p>
    </div>
  );
}
