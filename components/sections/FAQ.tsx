"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";

const faqs = [
  { q: "How quickly can you launch my AI automation?", a: "Most projects go live within 7–14 days. After our discovery call, we send a detailed scope and timeline. For the platform (self-serve), you can be publishing content the same day you sign up." },
  { q: "Do I need any technical knowledge to use NexaFlow?", a: "Not at all. Our done-for-you service handles everything. For the platform, if you can use a smartphone, you can use NexaFlow — it's designed for busy business owners, not developers." },
  { q: "Will the AI content sound like me?", a: "Yes. Our platform learns your brand voice from your existing content, website, and inputs. The done-for-you service includes a brand voice interview so every piece of content feels authentically yours." },
  { q: "What platforms does the social media tool support?", a: "Instagram, TikTok, LinkedIn, X (Twitter), Facebook Pages, Pinterest, YouTube, and Google Business Profile — 8 platforms out of the box." },
  { q: "Can I white-label the platform for my agency clients?", a: "Yes — our Agency plan includes full white-labeling. You rebrand the dashboard with your logo and colors and resell it under your agency name at any price you choose." },
  { q: "Is there a free trial?", a: "Yes. All platform plans include a 14-day free trial — no credit card required. For agency services, we offer a free 30-minute strategy call with a custom ROI estimate included at no cost." },
  { q: "What makes NexaFlow different from other AI tools?", a: "Most tools do one thing. NexaFlow combines a full-service AI automation agency with a powerful social media platform — so whether you want it done for you or do it yourself, you're covered under one roof with real people behind it." },
];

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <AnimatedSection delay={index * 0.05}>
      <motion.div
        className={`glass rounded-xl overflow-hidden border transition-colors duration-300 ${open ? "border-amber-500/35" : "border-[var(--border)]"}`}
      >
        <button
          onClick={() => setOpen(!open)}
          className="w-full flex items-start justify-between gap-4 p-5 text-left group"
        >
          <span className={`text-sm font-semibold transition-colors ${open ? "text-amber-400" : "text-[var(--text-1)] group-hover:text-amber-400"}`}>
            {q}
          </span>
          <motion.span
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ duration: 0.25 }}
            className={`mt-0.5 flex-shrink-0 w-5 h-5 rounded-full border flex items-center justify-center transition-all duration-300 ${
              open ? "border-amber-500 bg-amber-500/10" : "border-[var(--border)]"
            }`}
          >
            {open ? <Minus size={11} className="text-amber-400" /> : <Plus size={11} className="text-[var(--text-2)]" />}
          </motion.span>
        </button>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              <div className="px-5 pb-5 text-sm text-[var(--text-2)] leading-relaxed border-t border-[var(--border)] pt-3">
                {a}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </AnimatedSection>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="section-pad max-w-4xl mx-auto px-5">
      <AnimatedSection className="text-center mb-12" scale>
        <p className="text-xs text-amber-400 uppercase tracking-widest font-semibold mb-3">FAQ</p>
        <h2 className="text-4xl md:text-5xl font-black tracking-tight text-[var(--text-1)]">
          Common <span className="gradient-text">Questions</span>
        </h2>
      </AnimatedSection>

      <div className="space-y-3">
        {faqs.map((item, i) => (
          <FAQItem key={item.q} q={item.q} a={item.a} index={i} />
        ))}
      </div>
    </section>
  );
}
