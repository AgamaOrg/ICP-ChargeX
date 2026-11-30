import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronLeftIcon } from "@/components/ui/icons";

type PageHeaderProps = {
  title: string;
  /** Up to two icon actions on the right (design.md §3). */
  actions?: ReactNode;
  backHref?: string;
  backLabel?: string;
};

/**
 * Inner-screen header on the canvas: round back chip and a large title,
 * matching the home header (components/common/brand-header.tsx).
 */
export function PageHeader({ title, actions, backHref, backLabel = "Back" }: PageHeaderProps) {
  return (
    <header className="sticky top-0 z-30 mb-2 flex min-h-16 items-center gap-3 bg-canvas px-4 pt-4 pb-3 text-ink">
      {backHref && (
        <Link
          href={backHref}
          aria-label={backLabel}
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-surface shadow-card hover:bg-surface-muted"
        >
          <ChevronLeftIcon />
        </Link>
      )}
      <h1 className="min-w-0 flex-1 truncate text-2xl font-bold tracking-tight">{title}</h1>
      {actions && <div className="flex items-center gap-1">{actions}</div>}
    </header>
  );
}
