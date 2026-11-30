import type { ReactNode } from "react";
import { Logo } from "./logo";

type BrandHeaderProps = {
  title: ReactNode;
  /** Small uppercase line above the title, e.g. today's date. */
  eyebrow?: string;
  /** Right-hand controls, e.g. the bell and <HeaderMenu />. */
  actions?: ReactNode;
};

/**
 * Home header for the rider and admin screens (design.md §3): sits on the
 * canvas, controls in round chips, then the date and a large greeting.
 */
export function BrandHeader({ title, eyebrow, actions }: BrandHeaderProps) {
  return (
    <header className="flex flex-col gap-4 px-4 pt-5 pb-2">
      <div className="flex items-center justify-between gap-3">
        <Logo variant="icon" size="sm" />
        {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
      </div>
      <div className="min-w-0">
        {eyebrow && (
          <p className="text-sm font-semibold tracking-wider text-ink-muted uppercase">{eyebrow}</p>
        )}
        <h1 className="truncate text-3xl font-bold tracking-tight text-ink">{title}</h1>
      </div>
    </header>
  );
}
