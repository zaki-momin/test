"use client";
import { motion } from "framer-motion";
import Link from "next/link";

interface GlowButtonProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
}

export default function GlowButton({
  href,
  onClick,
  children,
  variant = "primary",
  className = "",
}: GlowButtonProps) {
  const base =
    "relative inline-flex items-center justify-center gap-2 rounded-full font-semibold text-sm px-7 py-3.5 transition-all duration-300 cursor-pointer";

  const styles =
    variant === "primary"
      ? `${base} bg-gradient-to-r from-amber-500 to-orange-500 text-black hover:from-yellow-400 hover:to-amber-500 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,140,0,0.5)]`
      : `${base} glass glass-hover text-white border border-amber-500/30 hover:border-amber-400/60`;

  const combined = `${styles} ${className}`;

  if (href) {
    return (
      <motion.div whileTap={{ scale: 0.97 }}>
        <Link href={href} className={combined}>
          {children}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button whileTap={{ scale: 0.97 }} onClick={onClick} className={combined}>
      {children}
    </motion.button>
  );
}
