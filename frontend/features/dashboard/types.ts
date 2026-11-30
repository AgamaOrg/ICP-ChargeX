export type TradingDay = {
  dateIso: string;
  earnedMinorUnits: number;
};

export type TradingSummary = {
  earnedMinorUnits: number;
  kwhSold: number;
  openOffers: number;
  last7Days: TradingDay[];
};

export type NotificationSeverity = "info" | "success" | "warning" | "danger";

export type NotificationCategory = "battery" | "lease" | "payment" | "maintenance";

/** Named AppNotification to avoid clashing with the DOM `Notification` type. */
export type AppNotification = {
  id: string;
  title: string;
  body: string;
  createdAt: string;
  severity: NotificationSeverity;
  category: NotificationCategory;
  read: boolean;
};

export type QuickActionsContext = {
  trackedBatteryId: string | null;
  activeLease: { id: string; batteryLabel: string; kioskName: string } | null;
  overdueLeaseId: string | null;
};

export type EnergyPeriod = "day" | "week" | "month";

/** Energy the rider's battery used and took in. Mock shape: no telemetry contract exists yet. */
export type EnergyUsage = {
  last7Days: { dateIso: string; usedKwh: number }[];
  totals: Record<EnergyPeriod, { usedKwh: number; chargedKwh: number }>;
};
