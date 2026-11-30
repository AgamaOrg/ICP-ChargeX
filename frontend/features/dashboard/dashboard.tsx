import { Suspense } from "react";
import { BrandHeader } from "@/components/common/brand-header";
import { HeaderMenu } from "@/components/common/header-menu";
import { formatLongDate } from "@/lib/format";
import { MOCK_NOW_ISO } from "@/lib/mock/fixtures";
import { ActiveLeasesList, ActiveLeasesSkeleton } from "./components/active-leases-list";
import { BatteryStatusCard, BatteryStatusSkeleton } from "./components/battery-status-card";
import { EnergyCards, EnergyCardsSkeleton } from "./components/energy-cards";
import { DashboardKuri } from "./components/live-battery";
import { NotificationBellPlaceholder, NotificationCenter } from "./components/notification-center";
import { QuickActions } from "./components/quick-actions";
import { BatteryProvider } from "./context/battery-context";
// TRADING PAUSED (2026-10-29): restore with the trading card below.
// import { TradingSummary, TradingSummarySkeleton } from "./components/trading-summary";
import {
  mockDashboardBattery,
  mockDashboardLeases,
  mockEnergyUsage,
  mockIncomingNotification,
  mockNotifications,
  mockQuickActionsContext,
  // mockTradingSummary, // TRADING PAUSED (2026-10-29)
  mockUserName,
} from "./data/mock";

// Each data surface sits in its own Suspense boundary: they read the
// ?demo= search param, and their fallbacks are the matching skeletons.
// All values are mock data (see data/mock.ts). On-screen demo labels were
// removed at the product owner's request (2026-10-29); keep these comments.
export default function Dashboard() {
  // Kuri and the My battery card share one battery state.
  return (
    <BatteryProvider initial={mockDashboardBattery}>
      <BrandHeader
        // Date and greeting follow the demo clock (9:00 AM), not the real one.
        eyebrow={formatLongDate(MOCK_NOW_ISO)}
        title={
          <>
            <span className="font-normal">Good morning,</span> {mockUserName}
          </>
        }
        actions={
          <>
            <Suspense fallback={<NotificationBellPlaceholder />}>
              <NotificationCenter initial={mockNotifications} incoming={mockIncomingNotification} />
            </Suspense>
            <HeaderMenu name={mockUserName} role="Rider" />
          </>
        }
      />
      <DashboardKuri name={mockUserName} />
      <div className="flex flex-col gap-4 px-4 pt-6 pb-6">
        <QuickActions {...mockQuickActionsContext} />
        <Suspense fallback={<EnergyCardsSkeleton />}>
          <EnergyCards usage={mockEnergyUsage} />
        </Suspense>
        <Suspense fallback={<ActiveLeasesSkeleton />}>
          <ActiveLeasesList leases={mockDashboardLeases} />
        </Suspense>
        <Suspense fallback={<BatteryStatusSkeleton />}>
          <BatteryStatusCard />
        </Suspense>
        {/* TRADING PAUSED (2026-10-29): hidden at the product owner's request, not deleted.
        <Suspense fallback={<TradingSummarySkeleton />}>
          <TradingSummary summary={mockTradingSummary} />
        </Suspense>
        */}
      </div>
    </BatteryProvider>
  );
}

