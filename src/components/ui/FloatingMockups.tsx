"use client";
import { motion } from "framer-motion";

// Floating document previews that orbit around the hero
export function FloatingMockups() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-[1]">
      {/* Resume mockup - left side */}
      <motion.div
        className="absolute left-[5%] top-[15%] w-[140px] md:w-[180px]"
        animate={{ y: [-8, 8, -8], rotate: [-2, 1, -2] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="rounded-lg bg-gradient-to-br from-slate-800/80 to-slate-900/80 border border-white/[0.08] p-3 backdrop-blur-sm shadow-2xl shadow-blue-500/5">
          <div className="flex items-center gap-2 mb-2.5">
            <div className="w-6 h-6 rounded-full bg-blue-500/20 border border-blue-500/30" />
            <div className="space-y-1 flex-1">
              <div className="h-1.5 bg-slate-600/60 rounded-full w-3/4" />
              <div className="h-1 bg-slate-700/40 rounded-full w-1/2" />
            </div>
          </div>
          <div className="space-y-1.5">
            <div className="h-1 bg-blue-500/20 rounded-full w-full" />
            <div className="h-1 bg-slate-700/30 rounded-full w-full" />
            <div className="h-1 bg-slate-700/30 rounded-full w-5/6" />
            <div className="h-1 bg-slate-700/30 rounded-full w-full" />
            <div className="h-1 bg-slate-700/30 rounded-full w-3/4" />
            <div className="mt-2 h-1 bg-blue-500/20 rounded-full w-full" />
            <div className="h-1 bg-slate-700/30 rounded-full w-full" />
            <div className="h-1 bg-slate-700/30 rounded-full w-4/5" />
          </div>
          <div className="mt-2 text-[6px] text-blue-400/40 font-medium">RESUME.PDF</div>
        </div>
      </motion.div>

      {/* Business plan mockup - right side */}
      <motion.div
        className="absolute right-[5%] top-[20%] w-[130px] md:w-[170px]"
        animate={{ y: [10, -6, 10], rotate: [2, -1, 2] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <div className="rounded-lg bg-gradient-to-br from-slate-800/80 to-slate-900/80 border border-white/[0.08] p-3 backdrop-blur-sm shadow-2xl shadow-purple-500/5">
          <div className="h-2 bg-purple-500/25 rounded w-2/3 mb-3" />
          <div className="grid grid-cols-2 gap-1.5 mb-2.5">
            <div className="h-8 rounded bg-purple-500/10 border border-purple-500/10" />
            <div className="h-8 rounded bg-blue-500/10 border border-blue-500/10" />
          </div>
          <div className="space-y-1.5">
            <div className="h-1 bg-slate-700/30 rounded-full w-full" />
            <div className="h-1 bg-slate-700/30 rounded-full w-5/6" />
            <div className="h-1 bg-slate-700/30 rounded-full w-full" />
            <div className="h-1 bg-slate-700/30 rounded-full w-2/3" />
          </div>
          <div className="mt-2 text-[6px] text-purple-400/40 font-medium">BUSINESS-PLAN.PDF</div>
        </div>
      </motion.div>

      {/* Email sequence mockup - bottom left */}
      <motion.div
        className="absolute left-[12%] bottom-[8%] w-[120px] md:w-[150px] hidden md:block"
        animate={{ y: [5, -10, 5], rotate: [1, -2, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      >
        <div className="rounded-lg bg-gradient-to-br from-slate-800/80 to-slate-900/80 border border-white/[0.08] p-2.5 backdrop-blur-sm shadow-2xl shadow-amber-500/5">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-1.5 py-1 border-b border-white/[0.04] last:border-0">
              <div className="w-3 h-3 rounded-full bg-amber-500/15 border border-amber-500/20 shrink-0" />
              <div className="flex-1 space-y-0.5">
                <div className="h-1 bg-slate-600/40 rounded-full w-4/5" />
                <div className="h-0.5 bg-slate-700/30 rounded-full w-full" />
              </div>
            </div>
          ))}
          <div className="mt-1.5 text-[6px] text-amber-400/40 font-medium">EMAIL-SEQUENCE</div>
        </div>
      </motion.div>

      {/* Chart/report mockup - bottom right */}
      <motion.div
        className="absolute right-[10%] bottom-[12%] w-[110px] md:w-[140px] hidden md:block"
        animate={{ y: [-6, 8, -6], rotate: [-1, 2, -1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      >
        <div className="rounded-lg bg-gradient-to-br from-slate-800/80 to-slate-900/80 border border-white/[0.08] p-2.5 backdrop-blur-sm shadow-2xl shadow-green-500/5">
          <div className="flex items-end gap-[3px] h-10 mb-2">
            {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t bg-gradient-to-t from-blue-500/30 to-blue-400/10"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
          <div className="h-px bg-slate-700/30 mb-1.5" />
          <div className="space-y-1">
            <div className="h-0.5 bg-slate-700/30 rounded-full w-full" />
            <div className="h-0.5 bg-slate-700/30 rounded-full w-3/4" />
          </div>
          <div className="mt-1.5 text-[6px] text-green-400/40 font-medium">DATA-REPORT.PDF</div>
        </div>
      </motion.div>
    </div>
  );
}
