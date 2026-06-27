"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Zap, Star } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import GlowButton from "@/components/ui/GlowButton";

const tiers = [
  {
    name: "Starter",
    monthly: 29,
    annual: 19,
    desc: "Perfect for solo creators and small businesses just getting started.",
    cta: "Start Free Trial",
    primary: false,
    features: [
      "50 AI posts / month",
      "3 social platforms",
      "Basic analytics",
      "Brand voice setup",
      "Email support",
    ],
  },
  {
    name: "Growth",
    monthly: 79,
    annual: 59,
    desc: "The sweet spot for growing businesses and marketing teams.",
    cta: "Start Free Trial",
    primary: true,
    badge: "Most Popular",
    features: [
      "Unlimited AI content",
      "8 social platforms",
      "Advanced analytics",
      "A/B content testing",
      "Team collaboration (5 users)",
      "Content approval workflows",
      "Priority support",
    ],
  },
  {
    name: "Agency",
    monthly: 199,
    annual: 149,
    desc: "White-label and multi-client management for agencies.",
    cta: "Start Free Trial",
    primary: false,
    features: [
      "Everything in Growth",
      "White-label platform",
      "Unlimited client accounts",
      "Custom integrations",
      "Dedicated account manager",
      "SOC 2 & GDPR compliance",
      "SLA guarantee",
    ],
  },
];

export default function Pricing() {
  const [annual, setAnnual] = useState(true);

  return (
    <section id="pricing" className="section-pad max-w-7xl mx-auto px-5">
      <AnimatedSection className="text-center mb-12">
        <p className="text-xs text-amber-400 uppercase tracking-widest font-semibold mb-3">
          Pricing
        </p>
        <h2 className="text-4xl md:text-5xl font-black tracking-tight">
          Simple, Transparent{" "}
          <span className="gradient-text">Pricing</span>
        </h2>
        <p className="text-slate-400 mt-4 max-w-lg mx-auto text-base">
          14-day free trial, no credit card required. Cancel anytime.
        </p>

        {/* Toggle */}
        <div className="inline-flex items-center gap-3 mt-8 glass rounded-full p-1.5">
          <button
            onClick={() => setAnnual(false)}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
              !annual ? "bg-amber-500 text-black" : "text-slate-400 hover:text-white"
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setAnnual(true)}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 flex items-center gap-2 ${
              annual ? "bg-amber-500 text-black" : "text-slate-400 hover:text-white"
            }`}
          >
            Annual
            <span className={`text-xs font-bold rounded-full px-2 py-0.5 ${annual ? "bg-black/20 text-black" : "bg-amber-500/20 text-amber-400"}`}>
              Save 30%
            </span>
          </button>
        </div>
      </AnimatedSection>

      <div className="grid md:grid-cols-3 gap-5">
        {tiers.map(({ name, monthly, annual: ann, desc, cta, primary, badge, features }, i) => (
          <AnimatedSection key={name} delay={i * 0.1}>
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              className={`rounded-3xl p-7 flex flex-col h-full relative overflow-hidden ${
                primary
                  ? "bg-gradient-to-b from-amber-500/15 to-orange-500/5 border border-amber-500/40"
                  : "glass glass-hover"
              }`}
            >
              {primary && (
                <div className="absolute inset-0 glow-amber opacity-20 pointer-events-none" />
              )}

              {badge && (
                <div className="absolute top-5 right-5 flex items-center gap-1 bg-amber-500 text-black text-xs font-black px-2.5 py-1 rounded-full">
                  <Star size={10} className="fill-black" />
                  {badge}
                </div>
              )}

              <div className="mb-6">
                <p className="text-amber-400 text-xs font-semibold uppercase tracking-widest mb-1">{name}</p>
                <div className="flex items-end gap-1.5 mb-2">
                  <span className="text-4xl font-black">
                    ${annual ? ann : monthly}
                  </span>
                  <span className="text-slate-500 text-sm mb-1.5">/month</span>
                </div>
                <p className="text-slate-400 text-sm">{desc}</p>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <Check size={15} className="text-amber-400 mt-0.5 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <GlowButton
                href="#contact"
                variant={primary ? "primary" : "secondary"}
                className="w-full justify-center"
              >
                {primary && <Zap size={14} />}
                {cta}
              </GlowButton>
            </motion.div>
          </AnimatedSection>
        ))}
      </div>

      {/* Agency done-for-you note */}
      <AnimatedSection className="mt-8">
        <div className="glass rounded-2xl p-6 text-center border border-amber-500/10">
          <p className="text-slate-400 text-sm">
            Looking for <span className="text-white font-semibold">done-for-you AI automation services</span>?{" "}
            <a href="#contact" className="text-amber-400 hover:text-amber-300 transition-colors underline underline-offset-2">
              Book a free strategy call
            </a>{" "}
            — we&apos;ll build a custom quote based on your business.
          </p>
        </div>
      </AnimatedSection>
    </section>
  );
}
