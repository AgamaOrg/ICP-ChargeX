import Link from "next/link";
import type { ComponentType, ReactNode, SVGProps } from "react";
import { Card } from "@/components/ui/card";
import { BatteryIcon, LeasesIcon, MapIcon, ReturnIcon } from "@/components/ui/icons";
import { ListRow } from "@/components/ui/list-row";
import { STATUS_TINT } from "@/components/ui/status-pill";
import { formatDuration, formatMoney } from "@/lib/format";
import { dueText, RENTAL_PILL, rentalStatus } from "../status";
import type { Rental } from "../types";
import { viewHref } from "./admin-nav";
import type { BranchStock } from "./branch-card";

type AdminHomeProps = {
  outNow: number;
  late: number;
  dueSoon: number;
  ready: number;
  /** Late and due-soon rentals, most urgent first. */
  attention: Rental[];
  stocks: BranchStock[];
  nowMs: number;
  onOpenRental: (id: string) => void;
};

const ATTENTION_LIMIT = 3;

export function AdminHome({
  outNow,
  late,
  dueSoon,
  ready,
  attention,
  stocks,
  nowMs,
  onOpenRental,
}: AdminHomeProps) {
  const top = attention[0];
  const shown = attention.slice(0, ATTENTION_LIMIT);
  const groups = [
    { status: "late" as const, label: `Late (${late})`, color: "text-danger" },
    { status: "due-soon" as const, label: `Due soon (${dueSoon})`, color: "text-warning" },
  ];

  return (
    <div className="flex flex-col gap-4">
      <Card aria-label="Shortcuts">
        <ul className="grid grid-cols-4 gap-2">
          <Shortcut icon={LeasesIcon} label="Rentals" href={viewHref("rentals")} />
          <Shortcut icon={ReturnIcon} label="Returned" href={`${viewHref("rentals")}&tab=returned`} />
          <Shortcut icon={BatteryIcon} label="Batteries" href={viewHref("batteries")} />
          <Shortcut icon={MapIcon} label="Map" href={viewHref("map")} />
        </ul>
      </Card>

      {/* Renting out lives on the round centre button in the nav. */}
      <dl className="grid grid-cols-2 gap-3">
        <Stat label="Out now" value={outNow} />
        <Stat label="Ready" value={ready} />
      </dl>

      {top && <MostUrgent rental={top} nowMs={nowMs} onOpen={onOpenRental} />}

      <Card aria-labelledby="attention-title" className="flex flex-col px-2">
        <div className="px-3">
          <SectionTitle id="attention-title" action={<SeeAll href={viewHref("rentals")} />}>
            Needs attention
          </SectionTitle>
        </div>
        {shown.length === 0 ? (
          <p className="px-3 py-3 text-base text-ink-muted">Everyone is on time.</p>
        ) : (
          groups.map(({ status, label, color }) => {
            const rows = shown.filter((r) => rentalStatus(r, nowMs) === status);
            if (rows.length === 0) return null;
            return (
              <div key={status}>
                <h3 className={`px-3 pt-3 pb-1 text-sm font-bold tracking-wider uppercase ${color}`}>{label}</h3>
                <ul className="flex flex-col gap-1">
                  {rows.map((rental) => (
                    <li key={rental.id} className={STATUS_TINT[RENTAL_PILL[status].tone]}>
                      <ListRow
                        onClick={() => onOpenRental(rental.id)}
                        leading={
                          <span className="flex size-10 items-center justify-center rounded-lg bg-primary-soft text-primary">
                            <BatteryIcon className="size-5" />
                          </span>
                        }
                        title={rental.riderName}
                        subtitle={dueText(rental, nowMs)}
                        trailing={
                          <span className="text-base font-bold tabular-nums text-ink">
                            {formatMoney(rental.costMinorUnits)}
                          </span>
                        }
                      />
                    </li>
                  ))}
                </ul>
              </div>
            );
          })
        )}
      </Card>

      <Card aria-labelledby="branches-title" className="flex flex-col gap-3">
        <SectionTitle id="branches-title" action={<SeeAll href={viewHref("batteries")} />}>
          Ready by branch
        </SectionTitle>
        <ul className="grid grid-cols-3 gap-2">
          {stocks.map(({ branch, batteries }) => {
            const count = batteries.filter((b) => b.status === "ready").length;
            return (
              <li key={branch.name}>
                <Link
                  href={`${viewHref("map")}&branch=${branch.code}`}
                  aria-label={`${branch.name}, ${count} ready. Show on map`}
                  className="flex min-h-16 flex-col justify-center rounded-lg bg-surface-muted px-3 py-2 hover:bg-line"
                >
                  <span className="text-sm font-semibold tracking-wider text-ink-muted uppercase">{branch.name}</span>
                  <span className={`text-2xl font-bold tabular-nums ${count === 0 ? "text-warning" : "text-ink"}`}>
                    {count}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Card>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <Card as="div" className="flex flex-col-reverse p-4">
      <dt className="text-sm font-semibold tracking-wider text-ink-muted uppercase">{label}</dt>
      <dd className="text-4xl font-bold tracking-tight tabular-nums text-ink">{value}</dd>
    </Card>
  );
}

/** Tinted highlight for the most urgent rental: red when late, amber when due soon. */
function MostUrgent({ rental, nowMs, onOpen }: { rental: Rental; nowMs: number; onOpen: (id: string) => void }) {
  const late = rentalStatus(rental, nowMs) === "late";
  const gapMinutes = Math.abs(Date.parse(rental.dueAt) - nowMs) / 60_000;
  return (
    <button
      type="button"
      onClick={() => onOpen(rental.id)}
      className={`flex items-center gap-3 rounded-xl p-4 text-left ${late ? "bg-danger-soft" : "bg-warning-soft"}`}
    >
      <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-surface text-ink">
        <ReturnIcon className="size-6" />
      </span>
      <span className="min-w-0 flex-1">
        <span className={`block text-sm font-semibold tracking-wider uppercase ${late ? "text-danger" : "text-warning"}`}>
          {late ? "Late by" : "Due back in"}
        </span>
        <span className="block text-2xl font-bold tracking-tight text-ink">{formatDuration(gapMinutes)}</span>
      </span>
      <span className="flex min-w-0 shrink-0 flex-col items-end">
        <span className="text-lg font-bold tabular-nums text-ink">{formatMoney(rental.costMinorUnits)}</span>
        <span className="max-w-32 truncate text-sm text-ink-muted">{rental.riderName}</span>
      </span>
    </button>
  );
}

type ShortcutProps = {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  label: string;
  href: string;
};

const SHORTCUT =
  "flex w-full flex-col items-center gap-1.5 rounded-lg py-1 text-sm font-medium text-ink";

function Shortcut({ icon: Icon, label, href }: ShortcutProps) {
  return (
    <li>
      <Link href={href} className={SHORTCUT}>
        <span className="flex size-12 items-center justify-center rounded-lg bg-primary-soft text-primary">
          <Icon className="size-6" />
        </span>
        {label}
      </Link>
    </li>
  );
}

function SectionTitle({ id, action, children }: { id: string; action?: ReactNode; children: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <h2 id={id} className="text-lg font-bold tracking-tight text-ink">
        {children}
      </h2>
      {action}
    </div>
  );
}

function SeeAll({ href }: { href: string }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-11 items-center rounded-full px-3 text-base font-semibold text-primary hover:bg-primary-soft"
    >
      See all
    </Link>
  );
}
