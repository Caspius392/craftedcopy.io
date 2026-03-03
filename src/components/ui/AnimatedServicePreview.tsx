"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

// Animated document preview that appears next to each service category
// Shows a tilted, perspective-shifted mockup of what the deliverable looks like
export function AnimatedServicePreview({
  variant,
}: {
  variant: "career" | "content" | "business" | "creative";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const previews: Record<string, React.ReactNode> = {
    career: <ResumeMockup />,
    content: <BlogMockup />,
    business: <PlanMockup />,
    creative: <BookMockup />,
  };

  return (
    <motion.div
      ref={ref}
      className="relative hidden lg:flex items-center justify-center"
      initial={{ opacity: 0, x: 40, rotateY: 15 }}
      animate={
        isInView
          ? { opacity: 1, x: 0, rotateY: 0 }
          : { opacity: 0, x: 40, rotateY: 15 }
      }
      transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
      style={{ perspective: "1000px" }}
    >
      <motion.div
        animate={{ y: [-4, 4, -4] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="relative"
      >
        {/* Glow behind the mockup */}
        <div className="absolute inset-0 blur-3xl opacity-30 bg-blue-500/20 rounded-2xl" />
        {previews[variant]}
      </motion.div>
    </motion.div>
  );
}

function ResumeMockup() {
  return (
    <div className="relative w-[200px] rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 border border-white/[0.1] p-4 shadow-2xl">
      <div className="flex items-center gap-3 mb-4 pb-3 border-b border-white/[0.06]">
        <div className="w-10 h-10 rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400 text-xs font-bold">JT</div>
        <div>
          <div className="h-2 bg-slate-300/80 rounded w-20 mb-1" />
          <div className="h-1.5 bg-slate-500/40 rounded w-14" />
        </div>
      </div>
      <div className="mb-3">
        <div className="h-1.5 bg-blue-400/30 rounded w-16 mb-2" />
        <div className="space-y-1">
          {[100, 90, 95, 80].map((w, i) => (
            <div key={i} className="h-1 bg-slate-600/30 rounded-full" style={{ width: `${w}%` }} />
          ))}
        </div>
      </div>
      <div>
        <div className="h-1.5 bg-blue-400/30 rounded w-14 mb-2" />
        <div className="space-y-1">
          {[95, 100, 70, 85, 90].map((w, i) => (
            <div key={i} className="h-1 bg-slate-600/30 rounded-full" style={{ width: `${w}%` }} />
          ))}
        </div>
      </div>
      <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-green-500 border-2 border-slate-900 flex items-center justify-center">
        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>
    </div>
  );
}

function BlogMockup() {
  return (
    <div className="relative w-[220px] rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 border border-white/[0.1] p-4 shadow-2xl">
      <div className="h-16 rounded-lg bg-gradient-to-br from-purple-500/20 to-blue-500/10 border border-white/[0.06] mb-3 flex items-center justify-center">
        <svg className="w-6 h-6 text-purple-400/60" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
          <path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="h-2.5 bg-slate-200/70 rounded w-4/5 mb-2" />
      <div className="h-1.5 bg-slate-500/30 rounded w-full mb-3" />
      <div className="space-y-1.5">
        {[100, 95, 100, 80, 100, 90, 75].map((w, i) => (
          <div key={i} className="h-1 bg-slate-600/25 rounded-full" style={{ width: `${w}%` }} />
        ))}
      </div>
      <div className="mt-3 flex gap-1.5">
        <div className="px-2 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-[7px] text-blue-400/60">SEO</div>
        <div className="px-2 py-0.5 rounded-full bg-green-500/10 border border-green-500/20 text-[7px] text-green-400/60">1,800 words</div>
      </div>
    </div>
  );
}

function PlanMockup() {
  return (
    <div className="relative w-[200px] rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 border border-white/[0.1] p-4 shadow-2xl">
      <div className="text-center mb-3 pb-2 border-b border-white/[0.06]">
        <div className="h-2 bg-slate-300/60 rounded w-3/4 mx-auto mb-1" />
        <div className="h-1.5 bg-slate-500/30 rounded w-1/2 mx-auto" />
      </div>
      <div className="grid grid-cols-2 gap-2 mb-3">
        <div className="rounded-lg bg-blue-500/10 border border-blue-500/15 p-2 text-center">
          <div className="text-blue-400 text-[10px] font-bold">$1.2M</div>
          <div className="text-slate-500 text-[6px]">Revenue Y1</div>
        </div>
        <div className="rounded-lg bg-purple-500/10 border border-purple-500/15 p-2 text-center">
          <div className="text-purple-400 text-[10px] font-bold">68%</div>
          <div className="text-slate-500 text-[6px]">Gross Margin</div>
        </div>
      </div>
      <div className="flex items-end gap-[2px] h-8 mb-2">
        {[25, 35, 30, 50, 45, 60, 55, 75, 70, 85, 80, 95].map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-t bg-gradient-to-t from-blue-500/40 to-blue-400/10"
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
      <div className="space-y-1">
        {[90, 100, 75].map((w, i) => (
          <div key={i} className="h-1 bg-slate-600/25 rounded-full" style={{ width: `${w}%` }} />
        ))}
      </div>
    </div>
  );
}

function BookMockup() {
  return (
    <div className="relative w-[170px]">
      {/* Book spine effect */}
      <div className="absolute left-0 top-2 bottom-2 w-3 bg-gradient-to-r from-amber-700/40 to-amber-600/20 rounded-l-sm" />
      <div className="ml-2 rounded-r-xl rounded-l-sm bg-gradient-to-br from-slate-800 to-slate-900 border border-white/[0.1] p-4 shadow-2xl">
        <div className="text-center mb-4">
          <div className="w-10 h-10 mx-auto mb-2 rounded-lg bg-amber-500/15 border border-amber-500/20 flex items-center justify-center">
            <svg className="w-5 h-5 text-amber-400/60" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
            </svg>
          </div>
          <div className="h-2 bg-slate-200/60 rounded w-3/4 mx-auto mb-1" />
          <div className="h-1.5 bg-amber-400/30 rounded w-1/2 mx-auto" />
        </div>
        <div className="space-y-3">
          <div>
            <div className="h-1 bg-slate-500/20 rounded w-10 mb-1.5" />
            <div className="space-y-1">
              {[100, 90, 95, 85].map((w, i) => (
                <div key={i} className="h-0.5 bg-slate-600/20 rounded-full" style={{ width: `${w}%` }} />
              ))}
            </div>
          </div>
          <div>
            <div className="h-1 bg-slate-500/20 rounded w-12 mb-1.5" />
            <div className="space-y-1">
              {[95, 100, 80, 90].map((w, i) => (
                <div key={i} className="h-0.5 bg-slate-600/20 rounded-full" style={{ width: `${w}%` }} />
              ))}
            </div>
          </div>
        </div>
        <div className="mt-3 text-center">
          <div className="px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/15 text-[7px] text-amber-400/50 inline-block">EPUB</div>
        </div>
      </div>
    </div>
  );
}
