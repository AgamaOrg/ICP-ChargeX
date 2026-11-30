import { MOCK_NOW_MS, mockBatteries, mockLeases } from "@/lib/mock/fixtures";
import type { Battery } from "@/lib/types/battery";
import type { AppNotification, EnergyUsage, QuickActionsContext, TradingSummary } from "../types";

const hoursAgo = (hours: number) => new Date(MOCK_NOW_MS - hours * 3_600_000).toISOString();
const daysAgo = (days: number) => hoursAgo(days * 24);

export const mockUserName = "Alex";

/** The battery the demo user currently holds. */
// Starts idle. It only charges after the rider taps Start charging.
export const mockDashboardBattery: Battery | null = mockBatteries[0] ? { ...mockBatteries[0], status: "idle" } : null;

export const mockDashboardLeases = mockLeases.filter((lease) => lease.status !== "completed");

export const mockQuickActionsContext: QuickActionsContext = (() => {
  const active = mockLeases.find((l) => l.status === "active" || l.status === "ending-soon");
  return {
    trackedBatteryId: mockDashboardBattery?.id ?? null,
    activeLease: active ? { id: active.id, batteryLabel: active.batteryLabel, kioskName: active.kioskName } : null,
    overdueLeaseId: mockLeases.find((l) => l.status === "overdue")?.id ?? null,
  };
})();

/** Assumed shape (no telemetry contract yet): kWh per day, oldest first, today last. */
export const mockEnergyUsage: EnergyUsage = {
  last7Days: [2.1, 0, 3.4, 2.8, 4.2, 1.6, 3.1].map((usedKwh, i) => ({ dateIso: daysAgo(6 - i), usedKwh })),
  totals: {
    day: { usedKwh: 3.1, chargedKwh: 2.4 },
    week: { usedKwh: 17.2, chargedKwh: 18.5 },
    month: { usedKwh: 68.9, chargedKwh: 71.3 },
  },
};

export const mockTradingSummary: TradingSummary = {
  earnedMinorUnits: 124_000,
  kwhSold: 12.4,
  openOffers: 2,
  last7Days: [
    { dateIso: daysAgo(6), earnedMinorUnits: 12_000 },
    { dateIso: daysAgo(5), earnedMinorUnits: 0 },
    { dateIso: daysAgo(4), earnedMinorUnits: 18_500 },
    { dateIso: daysAgo(3), earnedMinorUnits: 9_000 },
    { dateIso: daysAgo(2), earnedMinorUnits: 26_000 },
    { dateIso: daysAgo(1), earnedMinorUnits: 15_500 },
    { dateIso: daysAgo(0), earnedMinorUnits: 4_000 },
  ],
};

export const mockNotifications: AppNotification[] = [
  {
    id: "n-6",
    title: "Lease overdue",
    body: "CX-BAT-007 was due back 12 hours ago. Return it to any kiosk.",
    createdAt: hoursAgo(12),
    severity: "danger",
    category: "lease",
    read: false,
  },
  {
    id: "n-5",
    title: "Lease ending soon",
    body: "CX-BAT-063 is due back in about 2 hours.",
    createdAt: hoursAgo(0.5),
    severity: "warning",
    category: "lease",
    read: false,
  },
  {
    id: "n-4",
    title: "Charging",
    body: "CX-BAT-014 is charging at Kiosk A.",
    createdAt: hoursAgo(0.05),
    severity: "info",
    category: "battery",
    read: false,
  },
  {
    id: "n-1",
    title: "Need more time?",
    body: "You can extend CX-BAT-063 from Leases before it is due.",
    createdAt: hoursAgo(0.4),
    severity: "info",
    category: "payment",
    read: true,
  },
  {
    id: "n-2",
    title: "Scheduled maintenance",
    body: "Kiosk B will be offline Sunday from 2:00 to 4:00 AM.",
    createdAt: daysAgo(2),
    severity: "info",
    category: "maintenance",
    read: true,
  },
  // Was a "Payment received" notice; without a demo label it would present a
  // fake payment as real (rules.md §4), so it is a non-payment item now.
  {
    id: "n-3",
    title: "Lease completed",
    body: "You returned CX-BAT-021 to Kiosk B on time.",
    createdAt: daysAgo(4),
    severity: "success",
    category: "lease",
    read: true,
  },
];

/** Arrives a while after the dashboard opens, to demo live notifications. */
export const mockIncomingNotification: AppNotification = {
  id: "n-7",
  title: "Battery health check",
  body: "CX-BAT-014 passed its health check: 96% health.",
  createdAt: hoursAgo(0),
  severity: "success",
  category: "maintenance",
  read: false,
};

/** Demo speed: +1% a second while charging. */
export const CHARGE_TICK_MS = 1000;

/** A faulty or full battery won't start charging. */
export function startCharging(battery: Battery): Battery {
  if (battery.status === "fault" || battery.chargePercent >= 100) return battery;
  return { ...battery, status: "charging" };
}

/** Adds 1% while charging, stops at 100%. */
export function chargeTick(battery: Battery): Battery {
  if (battery.status !== "charging") return battery;
  const chargePercent = Math.min(100, battery.chargePercent + 1);
  return { ...battery, chargePercent, status: chargePercent >= 100 ? "idle" : "charging" };
}

/** shortcut: Kuri's rider tips are a fixed list, swap for real insights once telemetry exists. */
export const mockKuriTips = [
  "Hills drain me fastest. Swap before you drop under 20%.",
  "Ease off the throttle early and coast. I last longer that way.",
  "I don't like the heat. Park me in the shade when you can.",
  "Full tyres roll easier, so your charge goes farther.",
  "Carrying a heavy load? Plan a swap on long trips.",
  "Rainy day? Keep my cover shut and I'll stay happy.",
  "Bring me back on time and there's no extra hourly charge.",
  "Hard starts use a lot of charge. Smooth starts, longer rides.",
  "I'm 48 by 48 pixels and fully charged with good vibes.",
] as const;
