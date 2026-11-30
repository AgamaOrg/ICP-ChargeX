import Link from "next/link";
import type { ComponentType, SVGProps } from "react";
import { BatteryIcon, BoltIcon, HomeIcon, LeasesIcon, MapIcon } from "@/components/ui/icons";
import type { AdminView } from "../types";

type AdminNavProps = {
  view: AdminView;
  onRentOut: () => void;
};

type Item = { view: AdminView; label: string; icon: ComponentType<SVGProps<SVGSVGElement>> };

const LEFT: Item[] = [
  { view: "home", label: "Home", icon: HomeIcon },
  { view: "rentals", label: "Rentals", icon: LeasesIcon },
];
const RIGHT: Item[] = [
  { view: "batteries", label: "Batteries", icon: BatteryIcon },
  { view: "map", label: "Map", icon: MapIcon },
];

export const viewHref = (view: AdminView) => (view === "home" ? "/admin" : `/admin?view=${view}`);

/** Bottom nav with a raised centre action, like a wallet app's scan button. */
export function AdminNav({ view, onRentOut }: AdminNavProps) {
  return (
    <nav
      aria-label="Admin"
      className="fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
    >
      <ul className="mx-auto grid h-16 max-w-md grid-cols-5 items-center gap-1 rounded-full bg-surface px-2 shadow-sheet">
        {LEFT.map((item) => (
          <NavItem key={item.view} item={item} active={item.view === view} />
        ))}
        <li className="flex justify-center">
          <button
            type="button"
            onClick={onRentOut}
            className="-mt-6 flex flex-col items-center gap-0.5 text-xs font-semibold text-primary"
          >
            <span className="flex size-14 items-center justify-center rounded-full bg-brand-green text-primary-foreground shadow-sheet ring-4 ring-surface">
              <BoltIcon className="size-7" />
            </span>
            Rent out
          </button>
        </li>
        {RIGHT.map((item) => (
          <NavItem key={item.view} item={item} active={item.view === view} />
        ))}
      </ul>
    </nav>
  );
}

function NavItem({ item, active }: { item: Item; active: boolean }) {
  const Icon = item.icon;
  return (
    <li>
      <Link
        href={viewHref(item.view)}
        scroll
        aria-current={active ? "page" : undefined}
        className={`flex h-12 flex-col items-center justify-center gap-0.5 rounded-full text-xs font-semibold transition-colors duration-150 ${active ? "bg-primary-soft text-primary" : "text-ink-muted hover:bg-surface-muted"}`}
      >
        <Icon className="size-6" />
        {item.label}
      </Link>
    </li>
  );
}
