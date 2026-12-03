"use client";

import { formatLocalTime } from "@/lib/local-time";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

/** Live Bangalore time. Renders a placeholder on the server to avoid a hydration mismatch. */
export function LocalTime({ className }: { className?: string }) {
  const [time, setTime] = useState("BLR --:--");

  useEffect(() => {
    const update = () => setTime(formatLocalTime(new Date()));
    update();
    const id = setInterval(update, 30_000);
    return () => clearInterval(id);
  }, []);

  return <span className={cn("label tabular-nums", className)}>{time}</span>;
}
