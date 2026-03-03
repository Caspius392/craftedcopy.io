"use client";
import { motion } from "framer-motion";
import { StaggeredReveal } from "./StaggeredReveal";

const steps = [
  {
    title: "Choose your service",
    description: "Pick from 17 professional writing services",
    gradient: "from-blue-500/20 to-blue-500/0",
    iconPath: (
      <>
        <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
        <path d="M12 11h4" />
        <path d="M12 16h4" />
        <path d="M8 11h.01" />
        <path d="M8 16h.01" />
      </>
    ),
  },
  {
    title: "Share the details",
    description: "Tell us what you need in a quick chat",
    gradient: "from-purple-500/20 to-purple-500/0",
    iconPath: (
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    ),
  },
  {
    title: "Get your deliverable",
    description: "Polished PDF or EPUB, delivered to your inbox",
    gradient: "from-amber-500/20 to-amber-500/0",
    iconPath: (
      <>
        <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
        <path d="M14 2v4a2 2 0 0 0 2 2h4" />
        <path d="M12 18v-6" />
        <path d="m9 15 3 3 3-3" />
      </>
    ),
  },
];

export function HowItWorksReact() {
  return (
    <div className="grid md:grid-cols-3 gap-8 md:gap-6">
      {steps.map((step, i) => (
        <StaggeredReveal key={step.title} index={i}>
          <div className="relative flex flex-col items-center text-center">
            {/* Connecting line between steps */}
            {i < steps.length - 1 && (
              <div className="hidden md:block absolute top-10 right-[-2rem] w-16 h-0.5">
                <motion.div
                  className="h-full bg-gradient-to-r from-blue-500/40 to-purple-500/40"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 0.3 + i * 0.2 }}
                  viewport={{ once: true }}
                  style={{ transformOrigin: "left" }}
                />
              </div>
            )}

            {/* Glowing icon container */}
            <div className="relative mb-8">
              <div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-b ${step.gradient} blur-xl opacity-60`}
              />
              <motion.div
                className="relative w-20 h-20 rounded-2xl bg-[#1E293B] border border-white/[0.08] flex items-center justify-center"
                whileHover={{ scale: 1.05, borderColor: "rgba(59, 130, 246, 0.3)" }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <svg
                  className="w-8 h-8 text-blue-400"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  viewBox="0 0 24 24"
                >
                  {step.iconPath}
                </svg>
              </motion.div>
              {/* Step number */}
              <motion.div
                className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-blue-500 text-white text-xs font-bold flex items-center justify-center shadow-lg shadow-blue-500/30"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.2 + i * 0.15 }}
                viewport={{ once: true }}
              >
                {i + 1}
              </motion.div>
            </div>
            <h3 className="text-xl font-semibold text-slate-50 mb-3">
              {step.title}
            </h3>
            <p className="text-slate-400 text-sm max-w-xs">
              {step.description}
            </p>
          </div>
        </StaggeredReveal>
      ))}
    </div>
  );
}
