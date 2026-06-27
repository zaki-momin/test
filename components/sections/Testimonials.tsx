"use client";
import { Star, Quote } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import CountUp from "@/components/ui/CountUp";
import TiltCard from "@/components/ui/TiltCard";

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Owner, Bloom Bakery Co.",
    avatar: "SM",
    quote: "NexaFlow automated our entire follow-up sequence and social media. We went from spending 15 hours a week on marketing to less than 1. Revenue is up 43% in 3 months.",
    stars: 5,
  },
  {
    name: "Jason Park",
    role: "Founder, Park Digital Agency",
    avatar: "JP",
    quote: "The white-label platform is a game-changer. We resell it to 12 clients now and it's our highest-margin service. Setup was painless and support is genuinely excellent.",
    stars: 5,
  },
  {
    name: "Priya Nair",
    role: "Marketing Director, UrbanFit Studios",
    avatar: "PN",
    quote: "Our AI chatbot now handles 80% of inbound inquiries. Our team focuses on closing — not answering the same questions over and over. Worth every penny.",
    stars: 5,
  },
];

const bigStats = [
  { value: 43, suffix: "%", label: "Avg revenue increase in 90 days" },
  { value: 15, suffix: "hrs", label: "Saved per week per client" },
  { value: 80, suffix: "%", label: "Inbound queries handled by AI" },
];

export default function Testimonials() {
  return (
    <section className="section-pad relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-orange-950/5 to-transparent pointer-events-none dark:via-orange-950/10" />

      <div className="relative z-10 max-w-7xl mx-auto px-5">
        <AnimatedSection className="text-center mb-14" scale>
          <p className="text-xs text-amber-400 uppercase tracking-widest font-semibold mb-3">Client Results</p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-[var(--text-1)]">
            Real Businesses,{" "}
            <span className="gradient-text">Real Results</span>
          </h2>
        </AnimatedSection>

        {/* Stat row */}
        <div className="grid grid-cols-3 gap-5 mb-14">
          {bigStats.map(({ value, suffix, label }, i) => (
            <AnimatedSection key={label} delay={i * 0.1} className="text-center">
              <p className="text-4xl md:text-5xl font-black gradient-text-fire mb-2">
                <CountUp end={value} suffix={suffix} />
              </p>
              <p className="text-xs text-[var(--text-2)]">{label}</p>
            </AnimatedSection>
          ))}
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-5">
          {testimonials.map(({ name, role, avatar, quote, stars }, i) => (
            <AnimatedSection key={name} delay={i * 0.12} scale>
              <TiltCard className="h-full">
                <div className="glass glass-hover rounded-2xl p-6 flex flex-col h-full shimmer">
                  <Quote size={20} className="text-amber-500/40 mb-4" />
                  <p className="text-sm text-[var(--text-1)] leading-relaxed flex-1 mb-6">
                    &ldquo;{quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: stars }).map((_, j) => (
                      <Star key={j} size={12} className="text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <div className="flex items-center gap-3 border-t border-[var(--border)] pt-4">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-black text-black">{avatar}</span>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[var(--text-1)]">{name}</p>
                      <p className="text-xs text-[var(--text-2)]">{role}</p>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
