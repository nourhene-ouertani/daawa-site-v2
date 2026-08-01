"use client";

import { useEffect, useState } from "react";

type Left = { d: number; h: number; m: number; s: number };

function compute(target: number): Left {
  const diff = Math.max(0, target - Date.now());
  return {
    d: Math.floor(diff / 86400000),
    h: Math.floor((diff / 3600000) % 24),
    m: Math.floor((diff / 60000) % 60),
    s: Math.floor((diff / 1000) % 60),
  };
}

export default function Countdown({
  dateISO,
  accent,
  ink,
  compact = false,
}: {
  dateISO: string;
  accent: string;
  ink: string;
  compact?: boolean;
}) {
  const [left, setLeft] = useState<Left | null>(null);

  useEffect(() => {
    const target = new Date(dateISO).getTime();
    if (Number.isNaN(target)) return;
    setLeft(compute(target));
    const id = setInterval(() => setLeft(compute(target)), 1000);
    return () => clearInterval(id);
  }, [dateISO]);

  const cells: { v: number | null; l: string }[] = [
    { v: left?.d ?? null, l: "jours" },
    { v: left?.h ?? null, l: "heures" },
    { v: left?.m ?? null, l: "min" },
    { v: left?.s ?? null, l: "sec" },
  ];

  return (
    <div
      className="grid grid-cols-4 gap-[2cqw]"
      style={{ fontSize: compact ? "2.2cqw" : "2.6cqw" }}
    >
      {cells.map((c) => (
        <div
          key={c.l}
          className="rounded-[1.5cqw] py-[2.2cqw] text-center"
          style={{ border: `1px solid ${accent}44`, background: `${accent}0f` }}
        >
          <div
            className="font-display tabular-nums"
            style={{ fontSize: "6cqw", lineHeight: 1, color: ink }}
          >
            {c.v === null ? "--" : String(c.v).padStart(2, "0")}
          </div>
          <div
            className="mt-[1cqw] uppercase"
            style={{ letterSpacing: "0.22em", color: accent, fontSize: "1.9cqw" }}
          >
            {c.l}
          </div>
        </div>
      ))}
    </div>
  );
}
