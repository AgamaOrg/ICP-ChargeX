"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Battery } from "@/lib/types/battery";
import { useBatteryStatus } from "../hooks/use-battery-status";

type BatteryContextValue = ReturnType<typeof useBatteryStatus>;

const BatteryContext = createContext<BatteryContextValue | null>(null);

/** One battery state for the header pill, Kuri, and the My battery card. */
export function BatteryProvider({ initial, children }: { initial: Battery | null; children: ReactNode }) {
  return <BatteryContext value={useBatteryStatus(initial)}>{children}</BatteryContext>;
}

export function useLiveBattery(): BatteryContextValue {
  const value = useContext(BatteryContext);
  if (!value) throw new Error("useLiveBattery must be used inside <BatteryProvider>");
  return value;
}
