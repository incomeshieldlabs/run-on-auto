"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { navLinks, platformLinks } from "@/components/site-data";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [platformOpen, setPlatformOpen] = useState(false);

  const closeMenus = () => {
    setMobileMenuOpen(false);
    setPlatformOpen(false);
  };

  return (
    <header className="sticky top-0 z-[200] border-b border-white/10 bg-ink/82 backdrop-blur-2xl">
      <div className="container-shell py-5">
        <div className="flex items-center justify-between gap-6">
          <Link href="/" className="hidden shrink-0 lg:block">
            <Image
              src="/assets/brand/runonauto-ai-automation-logo-2-exact-transparent.png"
              alt="RunOnAuto"
              width={480}
              height={94}
              priority
              className="h-auto w-[198px]"
            />
          </Link>
          <nav className="hidden flex-1 items-center justify-center gap-7 text-sm text-white/72 lg:flex">
            <Link href={navLinks[0].href} className="hover:text-white">
              {navLinks[0].label}
            </Link>
            <div
              className="relative"
              onMouseEnter={() => setPlatformOpen(true)}
            >
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={platformOpen}
                onClick={() => setPlatformOpen((current) => !current)}
                onKeyDown={(event) => {
                  if (event.key === "Escape") {
                    setPlatformOpen(false);
                  }
                  if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setPlatformOpen(true);
                  }
                }}
                className="inline-flex items-center gap-2 text-white/82 hover:text-white focus:outline-none focus-visible:text-white"
              >
                <span>Platform</span>
                <span className={`text-xs transition-transform ${platformOpen ? "rotate-180" : ""}`}>▾</span>
              </button>
              {platformOpen ? (
                <div
                  role="menu"
                  onMouseEnter={() => setPlatformOpen(true)}
                  onMouseLeave={() => setPlatformOpen(false)}
                  className="fixed left-[36%] top-[78px] z-[9999] w-[360px] -translate-x-1/2 rounded-[26px] border border-white/12 bg-[#050b18] p-3 shadow-[0_28px_80px_rgba(2,8,23,0.62)]"
                >
                  {platformLinks.map((link, index) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      role="menuitem"
                      onClick={closeMenus}
                      className={`block rounded-[20px] px-4 py-4 hover:bg-white/[0.05] focus:bg-white/[0.05] focus:outline-none ${
                        index === 0 ? "border border-cyan/20 bg-cyan/10" : ""
                      }`}
                    >
                      <div className={`text-sm font-semibold ${index === 0 ? "text-cyan" : "text-white"}`}>
                        {link.label}
                      </div>
                      <p className="mt-1 text-sm leading-6 text-slate-400">{link.description}</p>
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
            {navLinks.slice(1).map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-white">
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href="/contact"
              className="rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white hover:border-white/35 hover:bg-white/5"
            >
              Book Free Automation Audit
            </Link>
            <Link
              href="/contact/ai-consultant"
              className="rounded-full bg-cyan px-5 py-3 text-sm font-semibold text-ink hover:bg-white"
            >
              Launch AI Consultant
            </Link>
          </div>
          <button
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileMenuOpen((current) => !current)}
            className="inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-semibold text-white lg:hidden"
          >
            Menu
          </button>
        </div>
        {mobileMenuOpen ? (
          <div
            id="mobile-nav"
            className="mt-4 rounded-[28px] border border-white/10 bg-slate-950/94 p-4 shadow-[0_28px_80px_rgba(2,8,23,0.48)] lg:hidden"
          >
            <div className="grid gap-2">
              <Link
                href="/contact/ai-consultant"
                onClick={closeMenus}
                className="rounded-[20px] border border-cyan/20 bg-cyan/10 px-4 py-4 text-sm font-semibold text-cyan"
              >
                Launch AI Consultant
              </Link>
              <Link
                href="/contact/assessment"
                onClick={closeMenus}
                className="rounded-[20px] border border-white/10 bg-white/[0.04] px-4 py-4 text-sm font-semibold text-white"
              >
                Book Free Automation Audit
              </Link>
            </div>
            <div className="mt-5 grid gap-2">
              <Link href="/" onClick={closeMenus} className="rounded-[20px] px-4 py-3 text-sm text-white/82 hover:bg-white/[0.05]">
                Home
              </Link>
              <details className="rounded-[20px] border border-white/8 bg-white/[0.03] px-4 py-3">
                <summary className="cursor-pointer list-none text-sm font-semibold text-white">
                  Platform
                </summary>
                <div className="mt-3 grid gap-2">
                  {platformLinks.map((link, index) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={closeMenus}
                      className={`rounded-[18px] px-3 py-3 ${
                        index === 0 ? "bg-cyan/10 text-cyan" : "text-white/82 hover:bg-white/[0.04]"
                      }`}
                    >
                      <div className="text-sm font-semibold">{link.label}</div>
                      <p className="mt-1 text-xs leading-5 text-slate-400">{link.description}</p>
                    </Link>
                  ))}
                </div>
              </details>
              {navLinks.slice(1).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenus}
                  className="rounded-[20px] px-4 py-3 text-sm text-white/82 hover:bg-white/[0.05]"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}
