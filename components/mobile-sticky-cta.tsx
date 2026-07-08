"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function MobileStickyCta() {
  const pathname = usePathname();

  if (!pathname || pathname.startsWith("/admin") || pathname.startsWith("/contact")) {
    return null;
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-40 px-4 md:hidden">
      <div className="mx-auto flex max-w-md justify-center">
        <Link
          href="/contact/ai-consultant"
          className="pointer-events-auto inline-flex w-full items-center justify-center rounded-full border border-cyan/30 bg-ink/92 px-5 py-4 text-sm font-semibold text-cyan shadow-[0_18px_50px_rgba(2,8,23,0.28)] backdrop-blur-xl"
        >
          Launch AI Consultant
        </Link>
      </div>
    </div>
  );
}
