"use client";
import { motion } from "framer-motion";
import { Building2, Layers, ArrowRight } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import GlowButton from "@/components/ui/GlowButton";

const arms = [
  {
    icon: Building2,
    tag: "Done-For-You",
    title: "AI Automation Agency",
    sub: "For local businesses & SMBs",
    desc: "We handle everything — AI chatbots, CRM automation, lead workflows, and social content — so you can focus on running your business.",
    bullets: [
      "Custom AI agents trained on your business",
      "CRM setup, lead routing & follow-ups",
      "Local SEO + AI content pipeline",
      "Live in days, not months",
    ],
    cta: "Explore Services",
    href: "#services",
    accent: "from-amber-500 to-orange-500",
    glow: "rgba(255,140,0,0.15)",
  },
  {
    icon: Layers,
    tag: "Self-Serve Platform",
    title: "Social Media AI Platform",
    sub: "For agencies & SaaS teams",
    desc: "A complete social media intelligence platform with AI content generation, scheduling, analytics, and white-label capabilities.",
    bullets: [
      "AI generates on-brand posts in seconds",
      "Schedule across 8+ platforms",
      "White-label for agency reselling",
      "14-day free trial, no card required",
    ],
    cta: "View Platform",
    href: "#platform",
    accent: "from-orange-500 to-red-500",
    glow: "rgba(255,69,0,0.15)",
  },
];

export default function DualICP() {
  return (
    <section id="solutions" className="section-pad max-w-7xl mx-auto px-5">
      <AnimatedSection className="text-center mb-14">
        <p className="text-xs text-amber-400 uppercase tracking-widest font-semibold mb-3">
          Two Ways to Grow
        </p>
        <h2 className="text-4xl md:text-5xl font-black tracking-tight">
          One Roof, Two{" "}
          <span className="gradient-text">Powerful Arms</span>
        </h2>
        <p className="text-slate-400 mt-4 max-w-xl mx-auto text-base">
          Whether you want us to do it for you or power your own agency — NexaFlow has you covered.
        </p>
      </AnimatedSection>

      <div className="grid md:grid-cols-2 gap-6">
        {arms.map(({ icon: Icon, tag, title, sub, desc, bullets, cta, href, accent, glow }, i) => (
          <AnimatedSection key={title} delay={i * 0.15}>
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3 }}
              className="glass glass-hover rounded-3xl p-8 h-full flex flex-col relative overflow-hidden"
              style={{ boxShadow: `0 0 60px ${glow}` }}
            >
              {/* Corner accent */}
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${accent} opacity-5 rounded-bl-full`} />

              <div className={`inline-flex items-center gap-2 bg-gradient-to-r ${accent} rounded-full px-3 py-1 mb-6 w-fit`}>
                <Icon size={12} className="text-black" />
                <span className="text-xs font-bold text-black">{tag}</span>
              </div>

              <h3 className="text-2xl font-black mb-1">{title}</h3>
              <p className="text-sm text-amber-400/80 font-medium mb-4">{sub}</p>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">{desc}</p>

              <ul className="space-y-3 mb-8 flex-1">
                {bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-sm text-slate-300">
                    <span className="mt-1 w-4 h-4 rounded-full bg-amber-500/20 border border-amber-500/30 flex items-center justify-center flex-shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>

              <GlowButton href={href} variant="secondary" className="w-full justify-center group">
                {cta}
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </GlowButton>
            </motion.div>
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
}
