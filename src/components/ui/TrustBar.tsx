"use client";
import { motion } from "framer-motion";

// Animated trust metrics bar — no fake logos, just real stats that build credibility
export function TrustBar() {
  const trustItems = [
    { icon: ShieldCheck, label: "Stripe Secured", sublabel: "Payments" },
    { icon: Clock, label: "2-Hour", sublabel: "Avg. Delivery" },
    { icon: FileCheck, label: "Quality", sublabel: "Checked" },
    { icon: Zap, label: "17 Services", sublabel: "Available" },
    { icon: Lock, label: "Full Rights", sublabel: "You Own It" },
    { icon: RefreshCw, label: "Free Revisions", sublabel: "48h Window" },
  ];

  return (
    <div className="relative overflow-hidden py-6">
      <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#0F172A] to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#0F172A] to-transparent z-10" />
      <motion.div
        className="flex gap-10 items-center"
        animate={{ x: [0, -600] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        {[...trustItems, ...trustItems].map((item, idx) => (
          <div
            key={idx}
            className="flex items-center gap-3 shrink-0 px-4 py-2 rounded-full border border-white/[0.06] bg-white/[0.02]"
          >
            <item.icon className="w-4 h-4 text-blue-400" />
            <div className="text-left">
              <div className="text-slate-200 text-xs font-semibold whitespace-nowrap">
                {item.label}
              </div>
              <div className="text-slate-500 text-[10px] whitespace-nowrap">
                {item.sublabel}
              </div>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

// Inline SVG icons to avoid lucide dependency in React bundle
function ShieldCheck({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function Clock({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />
    </svg>
  );
}

function FileCheck({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" /><path d="m9 15 2 2 4-4" />
    </svg>
  );
}

function Zap({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
    </svg>
  );
}

function Lock({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

function RefreshCw({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
      <path d="M21 3v5h-5" />
      <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
      <path d="M8 16H3v5" />
    </svg>
  );
}
