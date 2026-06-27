"use client";
import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import GlowButton from "@/components/ui/GlowButton";
import Particles from "@/components/ui/Particles";

export default function CTABanner() {
  return (
    <section id="contact" className="section-pad max-w-7xl mx-auto px-5">
      <AnimatedSection scale>
        <div className="relative rounded-3xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-950/50 via-orange-950/30 to-red-950/20 dark:from-amber-950/70 dark:via-orange-950/50 dark:to-red-950/30" />
          <div className="absolute inset-0 grid-overlay opacity-40" />
          <Particles count={30} />

          <div className="orb w-64 h-64 bg-amber-500 top-[-40px] left-[-40px]" />
          <div className="orb w-48 h-48 bg-orange-600 bottom-[-20px] right-[10%]" />
          <div className="absolute inset-0 rounded-3xl border border-amber-500/20" />

          <div className="relative z-10 px-8 md:px-16 py-16 flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="max-w-xl text-center md:text-left">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-xs text-amber-400 uppercase tracking-widest font-semibold mb-3"
              >
                Ready to Grow?
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-3xl md:text-5xl font-black tracking-tight mb-4 text-[var(--text-1)]"
              >
                Stop doing it manually.{" "}
                <span className="gradient-text-fire">Let AI do the heavy lifting.</span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-[var(--text-2)] text-base"
              >
                Book a free 30-minute strategy call. We&apos;ll map out your AI roadmap
                and give you a real ROI estimate — zero obligation.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="flex flex-col items-center gap-4"
            >
              <GlowButton href="#" variant="primary" className="whitespace-nowrap group text-sm px-8 py-4">
                <Calendar size={16} />
                Book Free Strategy Call
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </GlowButton>
              <GlowButton href="#pricing" variant="secondary" className="whitespace-nowrap text-sm px-8 py-4">
                Start Free Trial Instead
              </GlowButton>
              <p className="text-xs text-[var(--text-2)] text-center">No credit card. No commitment.</p>
            </motion.div>
          </div>
        </div>
      </AnimatedSection>
    </section>
  );
}
