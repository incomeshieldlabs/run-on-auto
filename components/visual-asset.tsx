import Image from "next/image";
import { getImageAssetSpec, hasImageAsset } from "@/lib/image-assets";

type VisualAssetProps = {
  filename: string;
  label: string;
  tone?: "dark" | "light";
  priority?: boolean;
  aspectClassName?: string;
  className?: string;
};

export function VisualAsset({
  filename,
  label,
  tone = "dark",
  priority = false,
  aspectClassName = "aspect-[4/3]",
  className = "",
}: VisualAssetProps) {
  const spec = getImageAssetSpec(filename);
  const assetExists = hasImageAsset(filename);
  const toneClasses =
    tone === "dark"
      ? "border-white/10 bg-white/[0.06] text-white shadow-[0_28px_90px_rgba(2,8,23,0.38)]"
      : "border-slate-200/90 bg-white text-ink shadow-[0_24px_70px_rgba(15,23,42,0.12)]";

  if (!assetExists) {
    return (
      <div
        className={`relative overflow-hidden rounded-[30px] border p-6 ${toneClasses} ${className}`}
        aria-label={`${label} placeholder for ${filename}`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.18),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(16,185,129,0.14),transparent_28%),linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0))]" />
        <div className={`relative flex min-h-[260px] flex-col justify-between gap-8 ${aspectClassName}`}>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] opacity-70">
              Image Placeholder
            </p>
            <h3 className="mt-3 font-display text-3xl">{label}</h3>
            {spec ? (
              <p className="mt-4 max-w-lg text-sm leading-6 opacity-75">
                {spec.alt}
              </p>
            ) : null}
          </div>
          <div className="rounded-2xl border border-current/10 bg-black/10 px-4 py-3 text-sm opacity-80">
            <span className="font-semibold">Asset filename:</span> {filename}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`group relative overflow-hidden rounded-[30px] border ${toneClasses} ${className}`}
    >
      <div className={`relative min-h-[260px] overflow-hidden ${aspectClassName}`}>
        <Image
          src={`/api/assets/${filename}`}
          alt={spec?.alt ?? label}
          fill
          priority={priority}
          sizes={spec?.sizes ?? "100vw"}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,17,31,0.04),rgba(8,17,31,0.2)_62%,rgba(8,17,31,0.44))]" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-[radial-gradient(circle_at_bottom,rgba(16,185,129,0.16),transparent_55%)]" />
      </div>
    </div>
  );
}
