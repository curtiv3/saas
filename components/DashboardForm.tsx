"use client";

import { useState } from "react";

type DashboardFormProps = {
  remainingFree: number;
  hasSubscription: boolean;
};

export default function DashboardForm({ remainingFree, hasSubscription }: DashboardFormProps) {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setLoading(true);

    const formData = new FormData(event.currentTarget);
    const response = await fetch("/api/compare", {
      method: "POST",
      body: formData
    });

    if (!response.ok) {
      const data = await response.json();
      setError(data.error ?? "Comparison failed.");
      setLoading(false);
      return;
    }

    const data = await response.json();
    window.location.href = `/results/${data.id}`;
  }

  return (
    <div className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-slate-300">
        <p>
          {hasSubscription
            ? "Unlimited comparisons available."
            : `Free comparisons remaining: ${remainingFree}`}
        </p>
        {!hasSubscription && (
          <a href="/dashboard#upgrade" className="text-indigo-400">
            Upgrade for unlimited
          </a>
        )}
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-sm text-slate-300">Baseline OpenAPI (File A)</label>
          <input
            name="baseline"
            type="file"
            accept=".json,.yaml,.yml"
            required
            className="mt-2 w-full rounded border border-slate-700 bg-slate-950 p-2 text-sm"
          />
        </div>
        <div>
          <label className="text-sm text-slate-300">Updated OpenAPI (File B)</label>
          <input
            name="comparison"
            type="file"
            accept=".json,.yaml,.yml"
            required
            className="mt-2 w-full rounded border border-slate-700 bg-slate-950 p-2 text-sm"
          />
        </div>
        {error && <p className="text-sm text-red-400">{error}</p>}
        <button
          type="submit"
          className="w-full rounded bg-indigo-500 px-4 py-2 text-white disabled:opacity-70"
          disabled={loading}
        >
          {loading ? "Comparing..." : "Compare specs"}
        </button>
      </form>
    </div>
  );
}
