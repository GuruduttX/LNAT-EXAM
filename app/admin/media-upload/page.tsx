"use client";

import { useState } from "react";
import { Check, Copy, UploadCloud } from "lucide-react";
import toast from "react-hot-toast";
import { adminFetch } from "@/lib/adminApiClient";

/*
  Upload a photo or PDF from this device and get its public URL, to paste into
  the Claude CMS connector (/mcp) or any admin form. The connector's own tools
  can only copy files from a public URL, not from the user's device.
*/

type Uploaded = { url: string; name: string; sizeKb: number };

export default function MediaUploadPage() {
  const [busy, setBusy] = useState(false);
  const [items, setItems] = useState<Uploaded[]>([]);
  const [copied, setCopied] = useState("");

  async function upload(files: FileList | null) {
    if (!files?.length) return;
    setBusy(true);
    try {
      for (const file of Array.from(files)) {
        const form = new FormData();
        form.append("file", file);
        form.append("folder", file.type === "application/pdf" ? "LNAT_EXAM/resources" : "LNAT_EXAM/media");
        const res = await adminFetch("/api/admin/upload", { method: "POST", body: form });
        const data = (await res.json().catch(() => ({}))) as { url?: string; error?: string; message?: string };
        if (!res.ok || !data.url) {
          toast.error(`${file.name}: ${data.error || data.message || "upload failed"}`);
          continue;
        }
        setItems((prev) => [{ url: data.url!, name: file.name, sizeKb: Math.round(file.size / 1024) }, ...prev]);
      }
    } finally {
      setBusy(false);
    }
  }

  async function copy(url: string) {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(url);
      setTimeout(() => setCopied(""), 2000);
    } catch {
      toast.error("Could not copy: select the URL and copy it by hand.");
    }
  }

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-semibold text-[#FDFBF7]">Media upload</h1>
      <p className="mt-1 text-sm text-slate-400">
        Upload a photo (JPG, PNG, WebP, AVIF, GIF) or a PDF from this device. Copy the URL it shows and paste it into Claude or any admin form.
      </p>

      <label
        className={`mt-6 flex cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-slate-700 bg-[#0B1221] px-6 py-12 text-center transition-colors hover:border-[#C4A47C]/60 ${busy ? "pointer-events-none opacity-60" : ""}`}
      >
        <UploadCloud size={32} className="text-[#C4A47C]" />
        <span className="text-sm font-medium text-[#FDFBF7]">{busy ? "Uploading…" : "Choose files to upload"}</span>
        <span className="text-xs text-slate-500">Images and PDFs, one or more</span>
        <input
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp,image/avif,image/gif,application/pdf"
          className="sr-only"
          disabled={busy}
          onChange={(e) => {
            void upload(e.target.files);
            e.target.value = "";
          }}
        />
      </label>

      {items.length > 0 && (
        <ul className="mt-6 space-y-3">
          {items.map((item) => (
            <li key={item.url} className="rounded-xl border border-slate-800 bg-[#0B1221] p-4">
              <div className="flex items-center justify-between gap-3">
                <span className="truncate text-sm font-medium text-[#FDFBF7]">{item.name}</span>
                <span className="shrink-0 text-xs text-slate-500">{item.sizeKb} KB</span>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <input
                  readOnly
                  value={item.url}
                  onFocus={(e) => e.target.select()}
                  className="min-w-0 flex-1 rounded-md border border-slate-800 bg-slate-950 px-3 py-2 font-mono text-xs text-slate-300 outline-none"
                />
                <button
                  type="button"
                  onClick={() => void copy(item.url)}
                  className="flex shrink-0 items-center gap-1.5 rounded-md border border-[#C4A47C]/30 bg-[#C4A47C]/10 px-3 py-2 text-xs font-medium text-[#C4A47C] transition-colors hover:bg-[#C4A47C]/20"
                >
                  {copied === item.url ? <Check size={14} /> : <Copy size={14} />}
                  {copied === item.url ? "Copied" : "Copy URL"}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
