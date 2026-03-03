"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

// Jasper-style bento grid: mixed tiles with stats, quotes, and visual accents
// Uses pastel colors on dark to break the monotone

interface BentoItem {
  type: "stat" | "quote" | "visual";
  // stat
  value?: string;
  label?: string;
  color?: string;
  // quote
  quote?: string;
  name?: string;
  role?: string;
  photo?: string;
  // visual
  visual?: "documents" | "speed" | "quality";
}

const items: BentoItem[] = [
  {
    type: "stat",
    value: "2hrs",
    label: "Average delivery time across all services",
    color: "from-blue-500/20 to-blue-600/10",
  },
  {
    type: "quote",
    name: "James T.",
    role: "Software Engineer",
    quote: "Got callbacks from Google, Stripe, and two YC startups within a week.",
    photo: "/images/people/james.jpg",
  },
  {
    type: "visual",
    visual: "documents",
  },
  {
    type: "stat",
    value: "4.8%",
    label: "Click-through rate after our email sequence rewrite (up from 1.2%)",
    color: "from-purple-500/20 to-purple-600/10",
  },
  {
    type: "stat",
    value: "$50K",
    label: "Investor check secured with our business plan",
    color: "from-amber-500/20 to-amber-600/10",
  },
  {
    type: "quote",
    name: "Elena V.",
    role: "PhD Candidate",
    quote: "Won a $12K NSF grant on my first attempt.",
    photo: "/images/people/elena.jpg",
  },
  {
    type: "visual",
    visual: "speed",
  },
  {
    type: "stat",
    value: "17",
    label: "Professional writing services, from $15",
    color: "from-emerald-500/20 to-emerald-600/10",
  },
];

export function SocialProofBento() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div ref={ref} className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
      {items.map((item, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: idx * 0.08 }}
          className={
            item.type === "quote"
              ? "col-span-2 md:col-span-2"
              : item.type === "visual"
              ? "col-span-1"
              : "col-span-1"
          }
        >
          {item.type === "stat" && <StatTile {...item} />}
          {item.type === "quote" && <QuoteTile {...item} />}
          {item.type === "visual" && <VisualTile visual={item.visual!} />}
        </motion.div>
      ))}
    </div>
  );
}

function StatTile({ value, label, color }: BentoItem) {
  return (
    <div className={`relative rounded-2xl bg-gradient-to-br ${color} border border-white/[0.06] p-5 md:p-6 h-full min-h-[140px] flex flex-col justify-between overflow-hidden group`}>
      <div className="text-3xl md:text-4xl font-extrabold text-white/90 tracking-tight">
        {value}
      </div>
      <p className="text-slate-400 text-xs leading-relaxed mt-2">{label}</p>
      {/* Subtle glow */}
      <div className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full bg-white/[0.03] group-hover:bg-white/[0.06] transition-colors duration-500" />
    </div>
  );
}

function QuoteTile({ quote, name, role, photo }: BentoItem) {
  return (
    <div className="relative rounded-2xl border border-white/[0.08] bg-[rgba(30,41,59,0.5)] backdrop-blur-sm p-5 md:p-6 h-full flex flex-col justify-between overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />
      <blockquote className="text-slate-300 text-sm leading-relaxed mb-4">
        &ldquo;{quote}&rdquo;
      </blockquote>
      <div className="flex items-center gap-3">
        {photo ? (
          <img
            src={photo}
            alt={name || ""}
            className="w-9 h-9 rounded-full object-cover border-2 border-white/[0.1] shrink-0"
            loading="lazy"
          />
        ) : (
          <div className="w-9 h-9 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 text-xs font-bold shrink-0">
            {(name || "").split(" ").map((n) => n[0]).join("")}
          </div>
        )}
        <div>
          <div className="text-slate-200 text-xs font-semibold">{name}</div>
          <div className="text-slate-500 text-[10px]">{role}</div>
        </div>
      </div>
    </div>
  );
}

function VisualTile({ visual }: { visual: string }) {
  if (visual === "documents") {
    return (
      <div className="relative rounded-2xl border border-white/[0.06] bg-gradient-to-br from-slate-800/50 to-slate-900/50 p-5 h-full min-h-[140px] flex items-center justify-center overflow-hidden">
        {/* Stack of floating documents */}
        <div className="relative w-full h-20">
          <motion.div
            className="absolute left-2 top-0 w-14 h-[72px] rounded-lg bg-blue-500/10 border border-blue-500/15 flex flex-col p-2 gap-1"
            animate={{ y: [-2, 2, -2], rotate: [-3, -1, -3] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="h-1 bg-blue-400/30 rounded w-3/4" />
            <div className="h-0.5 bg-slate-600/30 rounded w-full" />
            <div className="h-0.5 bg-slate-600/30 rounded w-5/6" />
            <div className="h-0.5 bg-slate-600/30 rounded w-full" />
          </motion.div>
          <motion.div
            className="absolute left-8 top-2 w-14 h-[72px] rounded-lg bg-purple-500/10 border border-purple-500/15 flex flex-col p-2 gap-1"
            animate={{ y: [2, -2, 2], rotate: [1, 3, 1] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          >
            <div className="h-1 bg-purple-400/30 rounded w-2/3" />
            <div className="h-0.5 bg-slate-600/30 rounded w-full" />
            <div className="h-0.5 bg-slate-600/30 rounded w-4/5" />
            <div className="h-0.5 bg-slate-600/30 rounded w-full" />
          </motion.div>
          <motion.div
            className="absolute right-2 top-1 w-14 h-[72px] rounded-lg bg-amber-500/10 border border-amber-500/15 flex flex-col p-2 gap-1"
            animate={{ y: [-3, 3, -3], rotate: [2, -1, 2] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          >
            <div className="h-1 bg-amber-400/30 rounded w-1/2" />
            <div className="h-0.5 bg-slate-600/30 rounded w-full" />
            <div className="h-0.5 bg-slate-600/30 rounded w-3/4" />
            <div className="h-0.5 bg-slate-600/30 rounded w-full" />
          </motion.div>
        </div>
        <div className="absolute bottom-2 left-3 text-[9px] text-slate-500 font-medium">PDF &middot; EPUB &middot; DOCX</div>
      </div>
    );
  }

  if (visual === "speed") {
    return (
      <div className="relative rounded-2xl border border-white/[0.06] bg-gradient-to-br from-slate-800/50 to-slate-900/50 p-5 h-full min-h-[140px] flex flex-col items-center justify-center overflow-hidden">
        {/* Animated speed indicator */}
        <motion.div
          className="relative"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg className="w-16 h-16" viewBox="0 0 64 64" fill="none">
            <circle cx="32" cy="32" r="28" stroke="rgba(59,130,246,0.15)" strokeWidth="3" />
            <motion.circle
              cx="32" cy="32" r="28"
              stroke="url(#speedGrad)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="176"
              initial={{ strokeDashoffset: 176 }}
              animate={{ strokeDashoffset: [176, 30, 176] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
            <defs>
              <linearGradient id="speedGrad" x1="0" y1="0" x2="64" y2="64">
                <stop stopColor="#3B82F6" />
                <stop offset="1" stopColor="#8B5CF6" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
            </svg>
          </div>
        </motion.div>
        <div className="text-[10px] text-slate-500 font-medium mt-2">Fast Turnaround</div>
      </div>
    );
  }

  return null;
}
