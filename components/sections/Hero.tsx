"use client";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles, TrendingUp, Clock, Users } from "lucide-react";
import GlowButton from "@/components/ui/GlowButton";
import CountUp from "@/components/ui/CountUp";

const stats = [
  { icon: TrendingUp, value: 12, suffix: "M+", label: "Revenue Generated" },
  { icon: Clock, value: 18, suffix: "hrs", label: "Saved per Week" },
  { icon: Users, value: 500, suffix: "+", label: "Brands Automated" },
];

const words = ["Automate.", "Amplify.", "Dominate."];

export default function Hero() {
  const wordRef = useRef<HTMLSpanElement>(null);
  const wordIndex = useRef(0);

  useEffect(() => {
    const el = wordRef.current;
    if (!el) return;

    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$";
    let interval: ReturnType<typeof setInterval>;
    let timeout: ReturnType<typeof setTimeout>;

    const scramble = (target: string) => {
      let iteration = 0;
      clearInterval(interval);
      interval = setInterval(() => {
        if (!el) return;
        el.textContent = target
          .split("")
          .map((char, i) => {
            if (i < iteration) return target[i];
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("");
        if (iteration >= target.length) {
          clearInterval(interval);
        }
        iteration += 0.5;
      }, 30);
    };

    const cycle = () => {
      const word = words[wordIndex.current % words.length];
      scramble(word);
      wordIndex.current++;
      timeout = setTimeout(cycle, 2800);
    };

    cycle();
    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden grid-overlay">
      {/* Ambient orbs */}
      <div className="orb w-[500px] h-[500px] bg-amber-500/10 top-[-100px] left-[-100px] pulse-glow" />
      <div className="orb w-[400px] h-[400px] bg-orange-600/10 bottom-[-80px] right-[-80px] pulse-glow" style={{ animationDelay: "1.5s" }} />
      <div className="orb w-[300px] h-[300px] bg-yellow-400/5 top-[40%] left-[60%] pulse-glow" style={{ animationDelay: "0.8s" }} />

      <div className="relative z-10 max-w-7xl mx-auto px-5 pt-32 pb-24 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-8 border border-amber-500/20"
        >
          <Sparkles size={13} className="text-amber-400" />
          <span className="text-xs text-slate-300 font-medium">
            AI Automation + Social Media Intelligence
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[1.05] mb-6"
        >
          Your Business,
          <br />
          <span className="gradient-text-fire glow-text">
            <span ref={wordRef}>Automate.</span>
          </span>
        </motion.h1>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          NexaFlow delivers done-for-you AI automation for local businesses and a powerful
          social media AI platform for agencies — all under one roof.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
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

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="grid grid-cols-3 max-w-2xl mx-auto gap-4"
        >
          {stats.map(({ icon: Icon, value, suffix, label }) => (
            <div
              key={label}
              className="glass rounded-2xl p-5 flex flex-col items-center gap-2 group hover:border-amber-500/30 transition-all duration-300"
            >
              <Icon size={18} className="text-amber-400 group-hover:scale-110 transition-transform" />
              <p className="text-2xl md:text-3xl font-black gradient-text">
                <CountUp end={value} suffix={suffix} />
              </p>
              <p className="text-xs text-slate-500 text-center">{label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-slate-600">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-px h-8 bg-gradient-to-b from-amber-500/50 to-transparent"
        />
      </motion.div>
    </section>
  );
}
