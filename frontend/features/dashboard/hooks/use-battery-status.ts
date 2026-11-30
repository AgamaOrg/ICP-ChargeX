"use client";

import { useEffect, useRef, useState } from "react";
import { MOCK_NOW_MS } from "@/lib/mock/fixtures";
import type { Battery } from "@/lib/types/battery";
import { CHARGE_TICK_MS, chargeTick, startCharging } from "../data/mock";

/** Mock battery. Only charges after toggleCharging(); swap the insides for real telemetry later. */
export function useBatteryStatus(initial: Battery | null) {
  const [battery, setBattery] = useState(initial);
  const [updatedAtMs, setUpdatedAtMs] = useState(MOCK_NOW_MS);
  const mountedAt = useRef(0);
  const charging = battery?.status === "charging";

  useEffect(() => {
    mountedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (!charging) return;
    const id = setInterval(() => {
      setBattery((current) => current && chargeTick(current));
      setUpdatedAtMs(MOCK_NOW_MS + Date.now() - mountedAt.current);
    }, CHARGE_TICK_MS);
    return () => clearInterval(id);
  }, [charging]);

  function toggleCharging() {
    setBattery((current) =>
      current && (current.status === "charging" ? { ...current, status: "idle" } : startCharging(current)),
    );
  }

  return { battery, updatedAtMs, toggleCharging };
}
