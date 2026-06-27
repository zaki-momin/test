"use client";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles, TrendingUp, Clock, Users } from "lucide-react";
import GlowButton from "@/components/ui/GlowButton";
import CountUp from "@/components/ui/CountUp";
import Particles from "@/components/ui/Particles";

const stats = [
  { icon: TrendingUp, value: 12, suffix: "M+", label: "Revenue Generated" },
  { icon: Clock, value: 18, suffix: "hrs", label: "Saved per Week" },
  { icon: Users, value: 500, suffix: "+", label: "Brands Automated" },
];

const words = ["Automate.", "Amplify.", "Dominate.", "Accelerate."];

const container = {
  hidden: { opacity: 1 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const lineReveal = {
  hidden: { opacity: 0, y: 60, skewY: 3 },
  visible: { opacity: 1, y: 0, skewY: 0 },
};

export default function Hero() {
  const wordRef = useRef<HTMLSpanElement>(null);
  const wordIndex = useRef(0);

  useEffect(() => {
    const el = wordRef.current;
    if (!el) return;
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%&";
    let interval: ReturnType<typeof setInterval>;
    let timeout: ReturnType<typeof setTimeout>;

    const scramble = (target: string) => {
      let iteration = 0;
      clearInterval(interval);
      interval = setInterval(() => {
        if (!el) return;
        el.textContent = target
          .split("")
          .map((_, i) => {
            if (i < iteration) return target[i];
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("");
        if (iteration >= target.length) clearInterval(interval);
        iteration += 0.6;
      }, 28);
    };

    const cycle = () => {
      scramble(words[wordIndex.current % words.length]);
      wordIndex.current++;
      timeout = setTimeout(cycle, 2600);
    };
    const init = setTimeout(cycle, 800);
    return () => { clearInterval(interval); clearTimeout(timeout); clearTimeout(init); };
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden grid-overlay">
      {/* Canvas particles */}
      <Particles count={60} />

      {/* Ambient orbs */}
      <div className="orb w-[600px] h-[600px] bg-amber-500 top-[-150px] left-[-150px] pulse-glow" />
      <div className="orb w-[450px] h-[450px] bg-orange-600 bottom-[-100px] right-[-100px] pulse-glow" style={{ animationDelay: "1.5s" }} />
      <div className="orb w-[300px] h-[300px] bg-yellow-400 top-[35%] left-[55%] pulse-glow" style={{ animationDelay: "0.8s" }} />

      <div className="relative z-10 max-w-7xl mx-auto px-5 pt-32 pb-24 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-10"
        >
          <Sparkles size={13} className="text-amber-400" />
          <span className="text-xs text-[var(--text-2)] font-medium">
            AI Automation + Social Media Intelligence
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
        </motion.div>

        {/* Staggered headline */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="overflow-hidden mb-6"
        >
          <motion.h1
            variants={lineReveal}
            className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[1.05] text-[var(--text-1)]"
          >
            Your Business,
          </motion.h1>
          <motion.div variants={lineReveal}>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[1.05]">
              <span className="gradient-text-fire glow-text">
                <span ref={wordRef}>Automate.</span>
              </span>
            </h1>
          </motion.div>
        </motion.div>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="text-lg md:text-xl text-[var(--text-2)] max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          NexaFlow delivers done-for-you AI automation for local businesses and a powerful
          social media AI platform for agencies — all under one roof.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <GlowButton href="#pricing" variant="primary" className="text-sm group">
            Start Free — No Card Needed
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </GlowButton>
          <GlowButton href="#process" variant="secondary" className="text-sm group">
            <Play size={15} className="text-amber-400" />
            See How It Works
          </GlowButton>
        </motion.div>

        {/* Stats bar — staggered entrance */}
        <div className="grid grid-cols-3 max-w-2xl mx-auto gap-4">
          {stats.map(({ icon: Icon, value, suffix, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 40, scale: 0.88 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.85 + i * 0.12 }}
              className="glass rounded-2xl p-5 flex flex-col items-center gap-2 group hover:border-amber-500/30 transition-all duration-300 shimmer"
            >
              <Icon size={18} className="text-amber-400 group-hover:scale-110 transition-transform" />
              <p className="text-2xl md:text-3xl font-black gradient-text">
                <CountUp end={value} suffix={suffix} />
              </p>
              <p className="text-xs text-[var(--text-2)] text-center">{label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-[var(--text-2)]">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.4, repeat: Infinity }}
          className="w-px h-8 bg-gradient-to-b from-amber-500/60 to-transparent"
        />
      </motion.div>
    </section>
  );
}
