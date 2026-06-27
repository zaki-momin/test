"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Zap } from "lucide-react";
import GlowButton from "@/components/ui/GlowButton";
import ThemeToggle from "@/components/ui/ThemeToggle";

const links = [
  { label: "Services", href: "#services" },
  { label: "Platform", href: "#platform" },
  { label: "Process", href: "#process" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "py-3 bg-[var(--bg)]/90 backdrop-blur-xl border-b border-amber-500/10 shadow-[0_4px_30px_rgba(255,140,0,0.04)]"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <motion.div
            whileHover={{ rotate: 15, scale: 1.1 }}
            transition={{ duration: 0.2 }}
            className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center"
          >
            <Zap size={16} className="text-black" />
          </motion.div>
          <span className="text-xl font-bold tracking-tight text-[var(--text-1)]">
            Nexa<span className="gradient-text">Flow</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-sm text-[var(--text-2)] hover:text-[var(--text-1)] transition-colors duration-200 relative group"
            >
              {l.label}
              <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-gradient-to-r from-amber-500 to-orange-400 group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </nav>

        {/* Desktop CTA + toggle */}
        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />
          <GlowButton href="#contact" variant="secondary" className="text-xs px-5 py-2.5">
            Book a Call
          </GlowButton>
          <GlowButton href="#pricing" variant="primary" className="text-xs px-5 py-2.5">
            Start Free Trial
          </GlowButton>
        </div>

        {/* Mobile row */}
        <div className="md:hidden flex items-center gap-3">
          <ThemeToggle />
          <button
            className="text-[var(--text-2)] hover:text-[var(--text-1)] transition-colors"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden border-t border-amber-500/10 bg-[var(--bg-2)]"
          >
            <div className="px-5 py-6 flex flex-col gap-4">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-[var(--text-2)] hover:text-[var(--text-1)] text-sm transition-colors"
                >
                  {l.label}
                </a>
              ))}
              <div className="flex flex-col gap-2 mt-2">
                <GlowButton href="#contact" variant="secondary" className="w-full justify-center text-xs">Book a Call</GlowButton>
                <GlowButton href="#pricing" variant="primary" className="w-full justify-center text-xs">Start Free Trial</GlowButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
