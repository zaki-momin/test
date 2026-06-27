"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Search, Cpu, Rocket } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import TiltCard from "@/components/ui/TiltCard";

const steps = [
  {
    icon: Search,
    number: "01",
    title: "Discovery & Audit",
    desc: "We map your current systems, goals, and gaps in a free 30-minute strategy call. You walk away with a clear AI roadmap and ROI estimate — whether you hire us or not.",
    tag: "Free Strategy Call",
  },
  {
    icon: Cpu,
    number: "02",
    title: "Build & Integrate",
    desc: "Our team builds your custom AI stack — agents, automations, social workflows — and plugs them directly into your existing tools with zero disruption.",
    tag: "7–14 Days",
  },
  {
    icon: Rocket,
    number: "03",
    title: "Launch & Optimize",
    desc: "Go live and watch automation take over. We monitor performance, iterate on results, and scale what's working — with monthly reporting included.",
    tag: "Ongoing Support",
  },
];

function ConnectorLine() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <div ref={ref} className="hidden md:block absolute top-[3.5rem] left-[16.67%] right-[16.67%] h-px overflow-hidden">
      <motion.div
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 1.2, delay: 0.5, ease: "easeInOut" }}
        style={{ originX: 0 }}
        className="h-full bg-gradient-to-r from-transparent via-amber-500/40 to-transparent"
      />
    </div>
  );
}

export default function Process() {
  return (
    <section id="process" className="section-pad relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-950/5 to-transparent pointer-events-none dark:via-amber-950/10" />

      <div className="relative z-10 max-w-7xl mx-auto px-5">
        <AnimatedSection className="text-center mb-16" scale>
          <p className="text-xs text-amber-400 uppercase tracking-widest font-semibold mb-3">
            How It Works
          </p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-[var(--text-1)]">
            Three Steps to{" "}
            <span className="gradient-text">Full Automation</span>
          </h2>
          <p className="text-[var(--text-2)] mt-4 max-w-lg mx-auto text-base">
            From first call to full deployment — fast, clear, and risk-free.
          </p>
        </AnimatedSection>

        <div className="relative">
          <ConnectorLine />
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map(({ icon: Icon, number, title, desc, tag }, i) => (
              <AnimatedSection key={title} delay={i * 0.18} scale>
                <TiltCard>
                  <div className="glass glass-hover rounded-3xl p-8 flex flex-col items-center text-center group relative shimmer">
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="text-xs font-black text-amber-500/50 tracking-widest">{number}</span>
                    </div>

                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.25 }}
                      className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500/20 to-orange-500/10 border border-amber-500/20 flex items-center justify-center mb-6 group-hover:border-amber-500/50 group-hover:shadow-[0_0_24px_rgba(255,140,0,0.2)] transition-all duration-300"
                    >
                      <Icon size={28} className="text-amber-400" />
                    </motion.div>

                    <span className="text-xs font-bold text-amber-500 uppercase tracking-widest mb-3 bg-amber-500/10 rounded-full px-3 py-1">
                      {tag}
                    </span>
                    <h3 className="text-xl font-black mb-3 text-[var(--text-1)]">{title}</h3>
                    <p className="text-[var(--text-2)] text-sm leading-relaxed">{desc}</p>
                  </div>
                </TiltCard>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
