import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import { navLinks } from "@/components/site-data";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-mist text-ink">
      <div className="container-shell grid gap-10 py-16 lg:grid-cols-[1.2fr_0.9fr_0.9fr_1fr]">
        <div className="space-y-4">
          <BrandLogo className="w-fit" widthClassName="w-[176px] md:w-[220px]" />
          <h2 className="font-display text-3xl font-semibold">Automation Command Center for Growing Businesses.</h2>
          <p className="max-w-md text-steel">
            Enterprise-grade AI automation, business systems, and Operations Hub architecture for businesses ready to scale with more operational control.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slateblue">
            Explore
          </p>
          <div className="mt-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-steel hover:text-ink">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slateblue">
            Start Here
          </p>
          <div className="mt-4 flex flex-col gap-3">
            <Link href="/contact/ai-consultant" className="text-steel hover:text-ink">
              Launch AI Consultant
            </Link>
            <Link href="/contact/assessment" className="text-steel hover:text-ink">
              Automation Readiness Assessment
            </Link>
            <Link href="/contact" className="text-steel hover:text-ink">
              Book Free Automation Audit
            </Link>
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slateblue">
            Contact
          </p>
          <div className="mt-4 space-y-3 text-steel">
            <p>runonauto.co</p>
            <p>Premium AI automation and business systems consultancy.</p>
            <Link href="/contact/ai-consultant" className="font-semibold text-slateblue hover:text-ink">
              Launch AI Consultant
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
