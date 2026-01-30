"use client";

import { useState } from "react";

export default function UpgradeButton() {
  const [loading, setLoading] = useState(false);

  async function handleUpgrade() {
    setLoading(true);
    const response = await fetch("/api/stripe/checkout", { method: "POST" });
    if (!response.ok) {
      setLoading(false);
      return;
    }
    const data = await response.json();
    if (data.url) {
      window.location.href = data.url;
    }
  }

  return (
    <button
      type="button"
      onClick={handleUpgrade}
      disabled={loading}
      className="rounded bg-indigo-500 px-4 py-2 text-white disabled:opacity-70"
    >
      {loading ? "Redirecting..." : "Start Pro subscription"}
    </button>
  );
}
