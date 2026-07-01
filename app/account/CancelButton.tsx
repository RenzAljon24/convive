"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { CircularProgress } from "@mui/material";

export default function CancelButton({ id }: { id: number }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const cancel = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/booking/${id}/cancel`, { method: "POST" });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.errorMessage || "Could not cancel reservation.");
      }
      router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not cancel reservation.");
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-end gap-1">
      <button
        onClick={cancel}
        disabled={loading}
        className="rounded-lg border border-line px-4 py-2 text-sm font-medium text-muted transition-colors hover:border-red-500/60 hover:text-red-300 disabled:opacity-50"
      >
        {loading ? <CircularProgress size={16} sx={{ color: "#9AA3B2" }} /> : "Cancel"}
      </button>
      {error && <span className="text-xs text-red-300">{error}</span>}
    </div>
  );
}
