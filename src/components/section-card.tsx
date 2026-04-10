import { motion } from "framer-motion";
import type { PropsWithChildren } from "react";

type SectionCardProps = PropsWithChildren<{
  className?: string;
  interactive?: boolean;
}>;

export function SectionCard({
  children,
  className = "",
  interactive = true,
}: SectionCardProps) {
  return (
    <motion.section
      animate={{ opacity: 1, y: 0 }}
      className={`glass-card relative overflow-hidden rounded-[28px] p-5 sm:p-6 ${className}`}
      initial={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      whileHover={interactive ? { y: -3 } : undefined}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />
      {children}
    </motion.section>
  );
}
