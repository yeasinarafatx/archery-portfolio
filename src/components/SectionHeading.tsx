import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <Reveal className="mb-8 max-w-2xl sm:mb-10">
      <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.25em] text-accent font-semibold">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      {children && (
        <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
          {children}
        </p>
      )}
    </Reveal>
  );
}
