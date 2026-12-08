"use client";

import { use, useEffect, useState } from "react";
import CustomPageView from "@/components/custom/CustomPageView";
import { adminFetch } from "@/lib/adminApiClient";
import type { CustomPage } from "@/lib/customPages";

/* Admin preview of a custom page made through the /mcp connector, drafts included. */
export default function CustomPagePreview({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [page, setPage] = useState<CustomPage | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    adminFetch(`/api/admin/custom-pages/${encodeURIComponent(id)}`)
      .then(async (res) => {
        const data = (await res.json().catch(() => ({}))) as { page?: CustomPage; error?: string };
        if (cancelled) return;
        if (!res.ok || !data.page) setError(data.error || "Could not load the page.");
        else setPage(data.page);
      })
      .catch(() => !cancelled && setError("Could not load the page."));
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (error) return <p className="text-sm text-red-400">{error}</p>;
  if (!page) return <p className="text-sm text-slate-400">Loading preview…</p>;

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-800 bg-[#0B1221] px-4 py-3 text-sm">
        <span className="text-slate-300">
          Preview of <span className="font-medium text-[#FDFBF7]">/{page.slug}</span>
        </span>
        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${page.status === "published" ? "bg-emerald-500/10 text-emerald-400" : "bg-amber-500/10 text-amber-400"}`}
        >
          {page.status === "published" ? "Published" : "Draft: not public yet"}
        </span>
      </div>
      <div className="overflow-hidden rounded-xl bg-white">
        <CustomPageView page={page} siteUrl={window.location.origin} preview />
      </div>
    </div>
  );
}
