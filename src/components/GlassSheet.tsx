import type { PropsWithChildren } from "react";

export function GlassSheet({ children, className = "" }: PropsWithChildren<{ className?: string }>) {
  return (
    <section className={`rounded-2xl border border-white/[0.08] bg-white/[0.05] backdrop-blur-2xl ${className}`}>
      {children}
    </section>
  );
}
