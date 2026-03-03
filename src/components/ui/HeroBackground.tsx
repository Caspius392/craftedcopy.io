"use client";
import { BackgroundBeams } from "./BackgroundBeams";
import { motion } from "framer-motion";

export function HeroBackground() {
  return (
    <>
      <BackgroundBeams className="z-0" />
      {/* Subtle radial glow behind beams */}
      <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[900px] h-[700px] bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.12)_0%,transparent_70%)] pointer-events-none z-0" />
    </>
  );
}

export function HeroHeadline() {
  return (
    <div className="space-y-8">
      {/* Pill badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/5"
      >
        <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
        <span className="text-blue-400 text-xs font-medium tracking-wide uppercase">
          Professional writing, delivered in hours
        </span>
      </motion.div>

      {/* Main headline */}
      <motion.h1
        className="font-extrabold leading-[1.08] tracking-tight"
        style={{ fontSize: "clamp(2.5rem, 5vw + 1rem, 4.5rem)" }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        Writing that works.
        <br />
        <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-x">
          Delivered in hours.
        </span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        className="text-slate-400 max-w-2xl mx-auto leading-relaxed"
        style={{ fontSize: "clamp(1rem, 1.5vw + 0.5rem, 1.25rem)" }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        Professional resumes, business plans, marketing copy, and more&mdash;crafted by AI, quality-checked before delivery. From $15.
      </motion.p>

      {/* CTAs */}
      <motion.div
        className="flex flex-col sm:flex-row gap-4 justify-center pt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.8 }}
      >
        <a
          href="https://t.me/CraftedCopyBot"
          className="btn-primary px-8 py-4 text-lg"
        >
          Start Free Consultation
        </a>
        <a
          href="/pricing"
          className="btn-secondary px-8 py-4 text-lg"
        >
          View Pricing
        </a>
      </motion.div>
    </div>
  );
}
