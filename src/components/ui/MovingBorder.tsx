"use client";
import { useRef } from "react";
import { motion, useAnimationFrame } from "framer-motion";
import { cn } from "../../lib/utils";

export function MovingBorder({
  children,
  duration = 4000,
  className,
  containerClassName,
  borderClassName,
  as: Component = "div",
  ...otherProps
}: {
  children: React.ReactNode;
  duration?: number;
  className?: string;
  containerClassName?: string;
  borderClassName?: string;
  as?: React.ElementType;
  [key: string]: unknown;
}) {
  return (
    <Component
      className={cn(
        "relative overflow-hidden rounded-2xl bg-transparent p-[1px]",
        containerClassName
      )}
      {...otherProps}
    >
      <div
        className="absolute inset-0"
        style={{ borderRadius: "inherit" }}
      >
        <MovingGradient duration={duration} borderClassName={borderClassName} />
      </div>
      <div
        className={cn(
          "relative z-10 rounded-[inherit] bg-[rgba(30,41,59,0.9)] backdrop-blur-xl",
          className
        )}
      >
        {children}
      </div>
    </Component>
  );
}

function MovingGradient({
  duration,
  borderClassName,
}: {
  duration: number;
  borderClassName?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useAnimationFrame((time) => {
    if (!ref.current) return;
    const progress = (time % duration) / duration;
    const angle = progress * 360;
    ref.current.style.transform = `rotate(${angle}deg)`;
  });

  return (
    <div ref={ref} className="absolute inset-[-100%] flex items-center justify-center">
      <div
        className={cn(
          "h-[200%] w-1/3 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-60",
          borderClassName
        )}
      />
    </div>
  );
}
