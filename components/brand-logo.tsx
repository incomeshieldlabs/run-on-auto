"use client";

import Image from "next/image";
import Link from "next/link";

type BrandLogoProps = {
  light?: boolean;
  compact?: boolean;
  showTagline?: boolean;
  widthClassName?: string;
  className?: string;
};

export function BrandLogo({
  light = false,
  compact = false,
  showTagline = false,
  widthClassName = "w-[158px] md:w-[214px]",
  className = "",
}: BrandLogoProps) {
  const horizontalLogo = light
    ? "/assets/brand/runonauto-logo-horizontal-dark.svg"
    : "/assets/brand/runonauto-logo-horizontal-light.svg";
  const markLogo = light ? "/assets/brand/runonauto-mark-on-dark.svg" : "/assets/brand/runonauto-mark.svg";

  return (
    <Link href="/" className={`flex items-center ${className}`.trim()}>
      {compact ? (
        <Image src={markLogo} alt="RunOnAuto" width={44} height={44} priority className="h-11 w-11" />
      ) : (
        <div className="flex flex-col">
          <Image
            src={horizontalLogo}
            alt="RunOnAuto"
            width={240}
            height={48}
            priority
            className={`h-auto ${widthClassName}`}
          />
          {showTagline ? (
            <span className={`mt-1 text-xs font-medium ${light ? "text-slate-300" : "text-steel"}`}>
              Put Your Business on Autopilot.
            </span>
          ) : null}
        </div>
      )}
    </Link>
  );
}
