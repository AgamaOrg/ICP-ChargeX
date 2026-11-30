type LogoProps = {
  /** "icon" is the green app tile alone; "full" adds the "chargex" wordmark. */
  variant?: "icon" | "full";
  size?: "sm" | "md" | "lg";
  /** Adds the tagline under the full lockup. */
  tagline?: boolean;
  /** White logo without the tile, for brand-green backgrounds. */
  reversed?: boolean;
};

const ICON: Record<NonNullable<LogoProps["size"]>, string> = { sm: "size-11", md: "size-12", lg: "size-16" };
const WORDMARK: Record<NonNullable<LogoProps["size"]>, string> = { sm: "text-2xl", md: "text-4xl", lg: "text-5xl" };

/**
 * ChargeX logo from the logo sheet (design.md §4.5): a C drawn as a return
 * arrow around a bolt, on the green app tile. Inline SVG so it stays sharp
 * and follows the tokens. The same drawing is in app/icon.svg.
 */
export function Logo({ variant = "full", size = "md", tagline = false, reversed = false }: LogoProps) {
  if (variant === "icon") return <AppIcon label="ChargeX" className={ICON[size]} />;

  if (reversed) {
    return (
      <span className="inline-flex items-center gap-3">
        <AppIcon tile={false} className={ICON[size]} />
        <span className={`leading-none font-extrabold tracking-tight text-primary-foreground ${WORDMARK[size]}`}>
          charge<span className="text-brand-lime">x</span>
        </span>
      </span>
    );
  }

  return (
    <span className="inline-flex flex-col items-start gap-2">
      <span className="inline-flex items-center gap-3">
        <AppIcon className={ICON[size]} />
        {/* Lowercase "charge" in deep green, the "x" in ChargeX green. Large bold text, so 3:1 is enough. */}
        <span className={`leading-none font-extrabold tracking-tight text-primary ${WORDMARK[size]}`}>
          charge<span className="text-brand-green">x</span>
        </span>
      </span>
      {tagline && <span className="text-base font-semibold text-ink-muted">Battery rental for e-trikes</span>}
    </span>
  );
}

// Decorative next to the wordmark; named when it stands alone.
function AppIcon({ label, className, tile = true }: { label?: string; className: string; tile?: boolean }) {
  return (
    <svg
      viewBox="0 0 120 120"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={`shrink-0 ${className}`}
    >
      {tile && <rect width="120" height="120" rx="27" className="fill-brand-green" />}
      <g className="fill-primary-foreground stroke-primary-foreground" strokeLinejoin="round">
        <path d="M79.93 83.75 A31 31 0 1 1 80.74 36.96" fill="none" strokeWidth="12.5" strokeLinecap="round" />
        <path d="M90.40 45.66 L88.44 28.42 L73.05 45.51 Z" strokeWidth="3" />
        <path d="M64 39 L48 63.5 L58.5 63.5 L55 81 L72 55.5 L61.5 55.5 L66 39 Z" strokeWidth="1.6" />
      </g>
    </svg>
  );
}
