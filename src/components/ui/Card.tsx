"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Card({
  children,
  className,
  hover = true,
  onClick,
}: {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}) {
  const Comp = onClick ? motion.button : motion.div;
  return (
    <Comp
      onClick={onClick}
      whileHover={hover ? { y: -2, boxShadow: "0 12px 40px rgba(75,46,42,0.12)" } : undefined}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className={cn(
        "glass-card rounded-2xl p-5 shadow-sm",
        onClick && "cursor-pointer text-start w-full",
        className
      )}
    >
      {children}
    </Comp>
  );
}
