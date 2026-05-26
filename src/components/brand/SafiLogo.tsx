"use client";

import { motion } from "framer-motion";

export function SafiLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const sizes = { sm: "h-10", md: "h-14", lg: "h-20" };
  return (
    <motion.div
      className="flex items-center gap-3"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div
        className={`${sizes[size]} aspect-square rounded-2xl gradient-hero flex items-center justify-center shadow-lg shadow-chocolate/20`}
      >
        <span className="font-display text-white text-xl font-bold tracking-tight">
          S
        </span>
      </div>
      <div className="flex flex-col">
        <span className="font-display text-chocolate font-bold text-xl leading-tight tracking-wide">
          SAFI
        </span>
        <span className="text-[10px] uppercase tracking-[0.2em] text-turquoise font-semibold">
          Desserts™
        </span>
      </div>
    </motion.div>
  );
}
