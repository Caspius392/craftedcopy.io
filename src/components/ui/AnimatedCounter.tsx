"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

export function AnimatedCounter({
  value,
  label,
  numericTarget,
}: {
  value: string;
  label: string;
  numericTarget: number | null;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView || !numericTarget) return;
    let current = 0;
    const duration = 1200;
    const step = numericTarget / (duration / 16);
    let raf: number;
    const tick = () => {
      current = Math.min(current + step, numericTarget);
      setCount(Math.round(current));
      if (current < numericTarget) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isInView, numericTarget]);

  return (
    <motion.div
      ref={ref}
      className="text-center group"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <div className="text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
        {numericTarget ? count : value}
      </div>
      <div className="text-slate-500 text-sm font-medium">{label}</div>
    </motion.div>
  );
}
