"use client";
import { motion } from "framer-motion";
import {
  Wand2, Calendar, LineChart, Users2, Repeat2, Globe2, ShieldCheck, Layers3,
} from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";

const features = [
  {
    icon: Wand2,
    title: "AI Content Generator",
    desc: "Generate on-brand posts, captions, hooks, and visuals trained on your brand voice.",
    size: "col-span-2",
  },
  {
    icon: Calendar,
    title: "Smart Scheduler",
    desc: "Auto-publish to 8+ platforms at peak times.",
    size: "",
  },
  {
    icon: LineChart,
    title: "Performance Analytics",
    desc: "Track reach, engagement, and conversions in one dashboard.",
    size: "",
  },
  {
    icon: Users2,
    title: "Team Collaboration",
    desc: "Content approval workflows for agencies and multi-user teams.",
    size: "",
  },
  {
    icon: Repeat2,
    title: "Content Recycling",
    desc: "Evergreen posts auto-recycled — never run dry.",
    size: "",
  },
  {
    icon: Layers3,
    title: "White Label",
    desc: "Rebrand and resell the entire platform under your agency name.",
    size: "col-span-2",
  },
  {
    icon: Globe2,
    title: "8+ Networks",
    desc: "Instagram, TikTok, LinkedIn, X, Facebook, Pinterest, YouTube, Google Business.",
    size: "",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise Security",
    desc: "SOC 2, 256-bit SSL, GDPR-compliant data handling.",
    size: "",
  },
];

const platforms = ["Instagram", "TikTok", "LinkedIn", "X / Twitter", "Facebook", "YouTube", "Pinterest", "Google Business"];

export default function Platform() {
  return (
    <section id="platform" className="section-pad max-w-7xl mx-auto px-5">
      <AnimatedSection className="text-center mb-14">
        <p className="text-xs text-amber-400 uppercase tracking-widest font-semibold mb-3">
          The Platform
        </p>
        <h2 className="text-4xl md:text-5xl font-black tracking-tight">
          Social Media Intelligence,{" "}
          <span className="gradient-text">Automated</span>
        </h2>
        <p className="text-slate-400 mt-4 max-w-xl mx-auto text-base">
          Everything your agency or SaaS team needs to manage, generate, and scale social media — powered by AI.
        </p>
      </AnimatedSection>

      {/* Bento grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {features.map(({ icon: Icon, title, desc, size }, i) => (
          <AnimatedSection
            key={title}
            delay={i * 0.05}
            className={size === "col-span-2" ? "col-span-2" : "col-span-1"}
          >
            <motion.div
              whileHover={{ y: -3 }}
              transition={{ duration: 0.25 }}
              className="glass glass-hover rounded-2xl p-5 h-full group cursor-default"
            >
              <div className="w-9 h-9 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-4 group-hover:border-amber-400/40 transition-colors">
                <Icon size={17} className="text-amber-400" />
              </div>
              <h3 className="font-bold text-sm mb-1.5">{title}</h3>
              <p className="text-slate-500 text-xs leading-relaxed">{desc}</p>
            </motion.div>
          </AnimatedSection>
        ))}
      </div>

      {/* Platform support row */}
      <AnimatedSection>
        <div className="glass rounded-2xl p-6 flex flex-wrap items-center justify-center gap-3">
          <span className="text-xs text-slate-500 mr-2">Supported platforms:</span>
          {platforms.map((p) => (
            <span
              key={p}
              className="text-xs px-3 py-1.5 rounded-full border border-amber-500/15 text-slate-300 bg-amber-500/5"
            >
              {p}
            </span>
          ))}
        </div>
      </AnimatedSection>
    </section>
  );
}
