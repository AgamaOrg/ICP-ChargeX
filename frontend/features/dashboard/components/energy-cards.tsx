"use client";

import { useState, type ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { BatteryIcon, BoltIcon } from "@/components/ui/icons";
import { LoadingRegion, Skeleton } from "@/components/ui/skeleton";
import { formatEnergy, formatWeekday } from "@/lib/format";
import { useSimulatedLoad } from "@/lib/mock/use-simulated-load";
import type { EnergyPeriod, EnergyUsage } from "../types";

const PERIODS: { id: EnergyPeriod; label: string; title: string }[] = [
  { id: "day", label: "Day", title: "Today" },
  { id: "week", label: "Week", title: "This week" },
  { id: "month", label: "Month", title: "This month" },
];

const LABEL = "text-sm font-semibold tracking-wider text-ink-muted uppercase";

/** Two-card row: last 7 days of use, and used / charged for a chosen period. */
export function EnergyCards({ usage }: { usage: EnergyUsage }) {
  const { state, retry } = useSimulatedLoad("We couldn't load your energy use. Check your connection and try again.");
  const [period, setPeriod] = useState<EnergyPeriod>("day");

  if (state.status === "loading") return <EnergyCardsSkeleton />;
  if (state.status === "error") {
    return (
      <Card>
        <ErrorState message={state.message} onRetry={retry} />
      </Card>
    );
  }
  if (state.forceEmpty) {
    return (
      <Card>
        <EmptyState title="No energy use yet" description="Once you ride with a ChargeX battery, your daily use shows here." />
      </Card>
    );
  }

  const max = Math.max(...usage.last7Days.map((d) => d.usedKwh), 1);
  const totals = usage.totals[period];
  const current = PERIODS.find((p) => p.id === period) ?? PERIODS[0];

  return (
    <div className="grid grid-cols-5 gap-3">
      <Card aria-labelledby="usage-title" className="col-span-2 flex flex-col gap-3 p-4">
        <h2 id="usage-title" className={LABEL}>
          Last 7 days
        </h2>
        <ul className="flex min-h-24 flex-1 items-end justify-between gap-1">
          {usage.last7Days.map((day, i) => {
            const today = i === usage.last7Days.length - 1;
            const weekday = formatWeekday(day.dateIso);
            return (
              <li key={day.dateIso} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                <span className="sr-only">
                  {weekday}: {formatEnergy(day.usedKwh)}
                </span>
                <span
                  aria-hidden="true"
                  // Bar height is data, so it is the one inline style.
                  style={{ height: `${Math.max(6, (day.usedKwh / max) * 100)}%` }}
                  className={`w-full rounded-full ${today ? "bg-linear-to-t from-primary to-brand-green" : "bg-primary-soft"}`}
                />
                <span aria-hidden="true" className={`text-xs ${today ? "font-bold text-ink" : "text-ink-muted"}`}>
                  {weekday.charAt(0)}
                </span>
              </li>
            );
          })}
        </ul>
      </Card>

      <Card aria-labelledby="period-title" className="col-span-3 flex flex-col gap-2 p-4">
        <h2 id="period-title" className="text-lg font-bold tracking-tight text-ink">
          {current.title}
        </h2>
        <dl className="flex flex-col gap-2" aria-live="polite">
          <Total icon={<BoltIcon className="size-5 text-success" />} label="Charged" kwh={totals.chargedKwh} />
          <Total icon={<BatteryIcon className="size-5 text-ink-muted" />} label="Used" kwh={totals.usedKwh} />
        </dl>
        <div role="group" aria-label="Period" className="mt-auto grid grid-cols-3 rounded-full bg-surface-muted p-0.5">
          {PERIODS.map((p) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={period === p.id}
              onClick={() => setPeriod(p.id)}
              className={`min-h-11 rounded-full text-sm font-semibold transition-colors duration-150 ${period === p.id ? "bg-surface text-ink shadow-card" : "text-ink-muted"}`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </Card>
    </div>
  );
}

function Total({ icon, label, kwh }: { icon: ReactNode; label: string; kwh: number }) {
  return (
    <div className="flex items-center gap-2">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-surface-muted">{icon}</span>
      <div className="flex min-w-0 flex-col-reverse">
        <dt className="text-sm text-ink-muted">{label}</dt>
        <dd className="text-lg leading-tight font-bold tabular-nums text-ink">{formatEnergy(kwh)}</dd>
      </div>
    </div>
  );
}

export function EnergyCardsSkeleton() {
  return (
    <LoadingRegion label="Loading energy use">
      <div className="grid grid-cols-5 gap-3">
        <Card className="col-span-2 flex flex-col gap-3 p-4">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-24 w-full" />
        </Card>
        <Card className="col-span-3 flex flex-col gap-3 p-4">
          <Skeleton className="h-5 w-16" />
          <Skeleton className="h-5 w-20" />
          <Skeleton className="h-5 w-20" />
          <Skeleton className="h-11 w-full rounded-full" />
        </Card>
      </div>
    </LoadingRegion>
  );
}
