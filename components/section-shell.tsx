import type { HTMLAttributes } from "react";

export function SectionShell({
  children,
  className = "",
  ...props
}: HTMLAttributes<HTMLElement> & {
  children: React.ReactNode;
}) {
  return (
    <section className={`container-shell py-20 md:py-28 ${className}`} {...props}>
      {children}
    </section>
  );
}
