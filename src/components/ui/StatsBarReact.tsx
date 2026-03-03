"use client";
import { AnimatedCounter } from "./AnimatedCounter";

const stats = [
  { value: "2-hour", label: "average delivery", num: null },
  { value: "Quality", label: "checked before delivery", num: null },
  { value: "17", label: "professional services", num: 17 },
  { value: "Stripe", label: "secure payment", num: null },
];

export function StatsBarReact() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
      {stats.map((stat) => (
        <AnimatedCounter
          key={stat.label}
          value={stat.value}
          label={stat.label}
          numericTarget={stat.num}
        />
      ))}
    </div>
  );
}
