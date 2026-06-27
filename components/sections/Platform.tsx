"use client";
import { motion } from "framer-motion";
import { Wand2, Calendar, LineChart, Users2, Repeat2, Globe2, ShieldCheck, Layers3 } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import TiltCard from "@/components/ui/TiltCard";

const features = [
  { icon: Wand2,      title: "AI Content Generator", desc: "Generate on-brand posts, captions, hooks, and visuals trained on your brand voice.", wide: true },
  { icon: Calendar,   title: "Smart Scheduler",       desc: "Auto-publish to 8+ platforms at peak engagement times.",                          wide: false },
  { icon: LineChart,  title: "Performance Analytics", desc: "Track reach, engagement, and conversions in one dashboard.",                      wide: false },
  { icon: Users2,     title: "Team Collaboration",    desc: "Content approval workflows for agencies and multi-user teams.",                   wide: false },
  { icon: Repeat2,    title: "Content Recycling",     desc: "Evergreen posts auto-recycled — never run dry.",                                  wide: false },
  { icon: Layers3,    title: "White Label",           desc: "Rebrand and resell the entire platform under your agency name.",                  wide: true },
  { icon: Globe2,     title: "8+ Networks",           desc: "Instagram, TikTok, LinkedIn, X, Facebook, Pinterest, YouTube, Google Business.", wide: false },
  { icon: ShieldCheck,title: "Enterprise Security",   desc: "SOC 2, 256-bit SSL, GDPR-compliant data handling.",                              wide: false },
];

const platforms = ["Instagram","TikTok","LinkedIn","X / Twitter","Facebook","YouTube","Pinterest","Google Business"];

export default function Platform() {
  return (
    <section id="platform" className="section-pad max-w-7xl mx-auto px-5">
      <AnimatedSection className="text-center mb-14" scale>
        <p className="text-xs text-amber-400 uppercase tracking-widest font-semibold mb-3">The Platform</p>
        <h2 className="text-4xl md:text-5xl font-black tracking-tight text-[var(--text-1)]">
          Social Media Intelligence,{" "}
          <span className="gradient-text">Automated</span>
        </h2>
        <p className="text-[var(--text-2)] mt-4 max-w-xl mx-auto text-base">
          Everything your agency or SaaS team needs to manage, generate, and scale social media — powered by AI.
        </p>
      </AnimatedSection>

      {/* Bento grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {features.map(({ icon: Icon, title, desc, wide }, i) => (
          <AnimatedSection
            key={title}
            delay={i * 0.06}
            scale
            className={wide ? "col-span-2" : "col-span-1"}
          >
            <TiltCard className="h-full">
              <div className="glass glass-hover rounded-2xl p-5 h-full group cursor-default shimmer">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.2 }}
                  className="w-9 h-9 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-4 group-hover:border-amber-400/50 group-hover:bg-amber-500/15 transition-all"
                >
                  <Icon size={17} className="text-amber-400" />
                </motion.div>
                <h3 className="font-bold text-sm mb-1.5 text-[var(--text-1)]">{title}</h3>
                <p className="text-[var(--text-2)] text-xs leading-relaxed">{desc}</p>
              </div>
            </TiltCard>
          </AnimatedSection>
        ))}
      </div>

      {/* Platform row */}
      <AnimatedSection>
        <div className="glass rounded-2xl p-6 flex flex-wrap items-center justify-center gap-3">
          <span className="text-xs text-[var(--text-2)] mr-2">Supported platforms:</span>
          {platforms.map((p) => (
            <motion.span
              key={p}
              whileHover={{ scale: 1.05, y: -1 }}
              className="text-xs px-3 py-1.5 rounded-full border border-amber-500/20 text-[var(--text-2)] bg-amber-500/5 cursor-default"
            >
              {p}
            </motion.span>
          ))}
        </div>
      </AnimatedSection>
    </section>
  );
}
