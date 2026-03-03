"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "../../lib/utils";

interface Service {
  slug: string;
  name: string;
  price: string;
  delivery?: string;
  stripeLink?: string;
}

export function PricingTableReact({ services }: { services: Service[] }) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[rgba(30,41,59,0.4)] backdrop-blur-sm">
      {/* Header */}
      <div className="hidden md:grid grid-cols-[1fr_120px_120px_200px] gap-4 px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider border-b border-white/[0.08] bg-[rgba(15,23,42,0.5)]">
        <span>Service</span>
        <span>Price</span>
        <span>Delivery</span>
        <span></span>
      </div>

      {/* Rows */}
      {services.map((s, idx) => (
        <motion.div
          key={s.slug}
          className={cn(
            "relative grid grid-cols-1 md:grid-cols-[1fr_120px_120px_200px] gap-2 md:gap-4 items-center px-6 py-4 border-b border-white/[0.05] transition-colors",
            idx % 2 === 0 ? "bg-transparent" : "bg-[rgba(30,41,59,0.3)]"
          )}
          onMouseEnter={() => setHoveredIdx(idx)}
          onMouseLeave={() => setHoveredIdx(null)}
          initial={false}
          animate={{
            backgroundColor:
              hoveredIdx === idx
                ? "rgba(59, 130, 246, 0.06)"
                : idx % 2 === 0
                ? "rgba(0,0,0,0)"
                : "rgba(30, 41, 59, 0.3)",
          }}
          transition={{ duration: 0.2 }}
        >
          {/* Hover indicator line */}
          <AnimatePresence>
            {hoveredIdx === idx && (
              <motion.div
                className="absolute left-0 top-0 bottom-0 w-[2px] bg-blue-500"
                layoutId="priceHover"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
              />
            )}
          </AnimatePresence>

          <div>
            <a
              href={`/${s.slug}`}
              className="text-slate-50 font-medium hover:text-blue-400 transition-colors"
            >
              {s.name}
            </a>
            <p className="text-slate-500 text-xs mt-0.5 md:hidden">
              {s.price} &middot; {s.delivery}
            </p>
          </div>
          <div className="hidden md:block text-blue-400 font-semibold text-sm">
            {s.price}
          </div>
          <div className="hidden md:block text-slate-400 text-sm">
            {s.delivery}
          </div>
          <div className="flex gap-2">
            {s.stripeLink ? (
              <>
                <a
                  href={s.stripeLink}
                  className="btn-primary px-4 py-2 text-sm"
                >
                  Buy Now
                </a>
                <a
                  href="https://t.me/CraftedCopyBot"
                  className="btn-secondary px-4 py-2 text-sm"
                >
                  Chat
                </a>
              </>
            ) : (
              <a
                href="https://t.me/CraftedCopyBot"
                className="btn-secondary px-4 py-2 text-sm"
              >
                Order Now
              </a>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
