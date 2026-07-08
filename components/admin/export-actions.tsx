"use client";

import { useState } from "react";

type ExportAction = {
  href: string;
  label: string;
};

async function downloadFromRoute(action: ExportAction) {
  const response = await fetch(action.href, {
    credentials: "same-origin",
  });

  if (!response.ok) {
    const payload = (await response.json().catch(() => null)) as { error?: string } | null;
    throw new Error(payload?.error ?? `Unable to export ${action.label.toLowerCase()}.`);
  }

  const blob = await response.blob();
  const contentDisposition = response.headers.get("content-disposition");
  const fileNameMatch = contentDisposition?.match(/filename="([^"]+)"/);
  const fileName = fileNameMatch?.[1] ?? "runonauto-export.dat";
  const objectUrl = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = objectUrl;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(objectUrl);
}

export function AdminExportActions({ actions }: { actions: ExportAction[] }) {
  const [error, setError] = useState<string | null>(null);
  const [loadingHref, setLoadingHref] = useState<string | null>(null);

  return (
    <div className="flex flex-wrap items-center gap-3">
      {actions.map((action) => (
        <button
          key={action.href}
          type="button"
          onClick={async () => {
            setLoadingHref(action.href);
            setError(null);
            try {
              await downloadFromRoute(action);
            } catch (downloadError) {
              setError(
                downloadError instanceof Error
                  ? downloadError.message
                  : "Export failed. Please verify admin access and try again.",
              );
            } finally {
              setLoadingHref(null);
            }
          }}
          className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-ink"
        >
          {loadingHref === action.href ? `Preparing ${action.label}...` : action.label}
        </button>
      ))}
      {error ? (
        <div className="rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700">
          {error}
        </div>
      ) : null}
    </div>
  );
}
