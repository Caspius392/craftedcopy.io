"use client";
import { motion } from "framer-motion";
import { cn } from "../../lib/utils";

// Animated aurora/gradient mesh background — like jasper.ai's color wash sections
export function GradientMesh({
  className,
  variant = "blue",
}: {
  className?: string;
  variant?: "blue" | "purple" | "amber" | "mixed";
}) {
  const colors = {
    blue: ["rgba(59,130,246,0.15)", "rgba(96,165,250,0.1)", "rgba(59,130,246,0.05)"],
    purple: ["rgba(139,92,246,0.15)", "rgba(167,139,250,0.1)", "rgba(139,92,246,0.05)"],
    amber: ["rgba(245,158,11,0.12)", "rgba(251,191,36,0.08)", "rgba(245,158,11,0.04)"],
    mixed: ["rgba(59,130,246,0.12)", "rgba(139,92,246,0.1)", "rgba(245,158,11,0.06)"],
  };

  const c = colors[variant];

  return (
    <div className={cn("absolute inset-0 overflow-hidden pointer-events-none", className)}>
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full blur-[120px]"
        style={{ background: c[0], top: "-20%", left: "-10%" }}
        animate={{
          x: [0, 80, 0],
          y: [0, 40, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full blur-[120px]"
        style={{ background: c[1], top: "10%", right: "-15%" }}
        animate={{
          x: [0, -60, 0],
          y: [0, 60, 0],
          scale: [1, 0.95, 1],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />
      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full blur-[100px]"
        style={{ background: c[2], bottom: "-10%", left: "30%" }}
        animate={{
          x: [0, 50, 0],
          y: [0, -30, 0],
          scale: [1, 1.05, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 4 }}
      />
    </div>
  );
}
