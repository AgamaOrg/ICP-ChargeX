"use client";

import { KuriBanner } from "@/components/ui/kuri-banner";
import type { MoveName } from "@/components/ui/kuri-sprite";
import type { Battery } from "@/lib/types/battery";
import { useLiveBattery } from "../context/battery-context";
import { mockKuriTips } from "../data/mock";

/** Kuri's move and tip follow the battery. */
export function DashboardKuri({ name }: { name: string }) {
  const { battery } = useLiveBattery();
  const low = battery !== null && (battery.status === "fault" || battery.chargePercent <= 20);
  const move: MoveName = battery?.status === "charging" ? "charging" : low ? "low" : "idle";
  return (
    <KuriBanner
      move={move}
      charge={battery?.chargePercent ?? 100}
      tip={tip(battery, name)}
      urgent={low}
      insights={mockKuriTips}
    />
  );
}

function tip(battery: Battery | null, name: string): string {
  if (!battery) return `Hi ${name}, I'm Kuri. Lease a battery and I'll keep an eye on it.`;
  if (battery.status === "fault") return "Something is wrong with your battery. Bring it to any kiosk.";
  if (battery.chargePercent <= 20) return "Your battery is low. Swap it at a kiosk soon.";
  if (battery.status === "charging") return "Charging now. A full battery takes you farther.";
  return `Hi ${name}, your battery is ready to go.`;
}
