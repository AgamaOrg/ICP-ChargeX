"use client";

import Link from "next/link";
import { buttonClass } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { ReturnIcon, WalletIcon } from "@/components/ui/icons";
import { ListRow } from "@/components/ui/list-row";
import { LoadingRegion, Skeleton } from "@/components/ui/skeleton";
import { STATUS_TINT, StatusPill } from "@/components/ui/status-pill";
import { formatDuration, formatMoney, formatRelative } from "@/lib/format";
import { useMockNow } from "@/lib/mock/use-mock-now";
import { useSimulatedLoad } from "@/lib/mock/use-simulated-load";
import { byLeaseUrgency, LEASE_STATUS_PILL } from "@/lib/status";
import type { Lease } from "@/lib/types/lease";

const MAX_ROWS = 3;

type ActiveLeasesListProps = {
  leases: Lease[];
};

export function ActiveLeasesList({ leases }: ActiveLeasesListProps) {
  const { state, retry } = useSimulatedLoad("We couldn't load your leases. Check your connection and try again.");
  const now = useMockNow();

  if (state.status === "loading") return <ActiveLeasesSkeleton />;

  const rows = state.status === "ready" && !state.forceEmpty ? [...leases].sort(byLeaseUrgency).slice(0, MAX_ROWS) : [];
  const next = rows
    .filter((l) => l.status !== "overdue")
    .sort((a, b) => Date.parse(a.endsAt) - Date.parse(b.endsAt))[0];
  const overdue = rows.filter((l) => l.status === "overdue");

  return (
    <>
      {next && <NextReturn lease={next} nowMs={now} />}
      <Card aria-labelledby="active-leases-title" className="px-2">
        <SectionHeading />
        {state.status === "error" ? (
          <ErrorState message={state.message} onRetry={retry} />
        ) : rows.length === 0 ? (
          <EmptyState
            title="No active leases"
            description="When you lease a battery, it shows up here with the time left."
            action={
              <Link href="/batteries" className={buttonClass("secondary")}>
                Browse batteries
              </Link>
            }
          />
        ) : (
          <>
            <GroupLabel className="text-primary">Bring back</GroupLabel>
            <ul className="flex flex-col gap-1">
              {rows.map((lease) => {
                const pill = LEASE_STATUS_PILL[lease.status];
                const when =
                  lease.status === "overdue"
                    ? `Due ${formatRelative(lease.endsAt, now)}`
                    : `Due ${formatRelative(lease.endsAt, now)}`;
                return (
                  <li key={lease.id} className={STATUS_TINT[pill.tone]}>
                    <ListRow
                      href={`/leases?lease=${lease.id}`}
                      leading={<Chip icon={ReturnIcon} />}
                      title={lease.batteryLabel}
                      subtitle={when}
                      trailing={<StatusPill tone={pill.tone} label={pill.label} />}
                    />
                  </li>
                );
              })}
            </ul>
            {overdue.length > 0 && (
              <>
                <GroupLabel className="text-info">To pay</GroupLabel>
                <ul className="flex flex-col gap-1">
                  {overdue.map((lease) => (
                    <li key={lease.id} className={STATUS_TINT.danger}>
                      <ListRow
                        href={`/leases?lease=${lease.id}`}
                        leading={<Chip icon={WalletIcon} />}
                        title={lease.batteryLabel}
                        subtitle={`Extra ${formatDuration((now - Date.parse(lease.endsAt)) / 60_000)}, pay on return`}
                        trailing={
                          <span className="text-base font-bold tabular-nums text-ink">
                            {formatMoney(extraTimeOwed(lease, now))}
                          </span>
                        }
                      />
                    </li>
                  ))}
                </ul>
              </>
            )}
          </>
        )}
      </Card>
    </>
  );
}

// Late time is charged at the lease's hourly price, rounded up to whole hours.
// shortcut: mock rule, not a real billing contract; replace when pricing lands.
function extraTimeOwed(lease: Lease, nowMs: number): number {
  const hoursLate = Math.max(0, Math.ceil((nowMs - Date.parse(lease.endsAt)) / 3_600_000));
  return hoursLate * lease.pricePerHourMinorUnits;
}

/** Tinted countdown to the next lease that is not late yet. */
function NextReturn({ lease, nowMs }: { lease: Lease; nowMs: number }) {
  return (
    <Link
      href={`/leases?lease=${lease.id}`}
      className="flex items-center gap-3 rounded-xl bg-primary-soft p-4 hover:bg-line"
    >
      <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-surface text-primary">
        <ReturnIcon className="size-6" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold tracking-wider text-primary uppercase">Bring back in</span>
        <span className="block text-2xl font-bold tracking-tight text-ink">
          {formatDuration((Date.parse(lease.endsAt) - nowMs) / 60_000)}
        </span>
      </span>
      <span className="flex shrink-0 flex-col items-end">
        <span className="text-lg font-bold tabular-nums text-ink">{formatMoney(lease.costMinorUnits)}</span>
        <span className="text-sm text-ink-muted">{lease.batteryLabel}</span>
      </span>
    </Link>
  );
}

function GroupLabel({ className, children }: { className: string; children: string }) {
  return <h3 className={`px-3 pt-3 pb-1 text-sm font-bold tracking-wider uppercase ${className}`}>{children}</h3>;
}

function Chip({ icon: Icon }: { icon: typeof ReturnIcon }) {
  return (
    <span className="flex size-10 items-center justify-center rounded-lg bg-primary-soft text-primary">
      <Icon className="size-5" />
    </span>
  );
}

function SectionHeading() {
  return (
    <div className="flex items-center justify-between px-3 pb-1">
      <h2 id="active-leases-title" className="text-lg font-bold tracking-tight text-ink">
        Upcoming
      </h2>
      <Link
        href="/leases"
        className="inline-flex min-h-11 items-center rounded-full px-3 text-base font-semibold text-primary hover:bg-primary-soft"
      >
        See all
      </Link>
    </div>
  );
}

export function ActiveLeasesSkeleton() {
  return (
    <>
      <Skeleton className="h-20 w-full rounded-xl" />
      <Card className="px-2">
        <div className="px-3 pb-3">
          <Skeleton className="h-5 w-32" />
        </div>
        <LoadingRegion label="Loading active leases">
          {Array.from({ length: MAX_ROWS }, (_, i) => (
            <div key={i} className="flex min-h-16 items-center gap-3 px-3 py-2">
              <div className="flex flex-1 flex-col gap-2">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-3 w-36" />
              </div>
              <Skeleton className="h-8 w-20" />
            </div>
          ))}
        </LoadingRegion>
      </Card>
    </>
  );
}
