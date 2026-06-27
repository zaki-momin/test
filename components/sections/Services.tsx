"use client";
import { Bot, Share2, Globe, Workflow, MessageSquare, BarChart3 } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import TiltCard from "@/components/ui/TiltCard";

const services = [
  {
    icon: Bot,
    title: "AI Chatbots & Agents",
    desc: "Custom AI agents trained on your business data — handling support, lead qualification, and appointment booking 24/7.",
    tags: ["GPT-4", "RAG", "Voice AI"],
  },
  {
    icon: Workflow,
    title: "Business Automation",
    desc: "End-to-end automation of your lead routing, follow-ups, CRM sync, invoicing, and internal operations.",
    tags: ["Zapier", "n8n", "HubSpot"],
  },
  {
    icon: Share2,
    title: "Social Media Management",
    desc: "AI-powered content creation, scheduling, and engagement management across all platforms — done for you.",
    tags: ["Instagram", "LinkedIn", "TikTok"],
  },
  {
    icon: Globe,
    title: "Conversion Websites",
    desc: "Fast, lead-optimized websites built with AI-written copy and integrated chatbots, forms, and tracking.",
    tags: ["Next.js", "SEO", "CRO"],
  },
  {
    icon: MessageSquare,
    title: "CRM Setup & Nurture",
    desc: "Full CRM configuration with automated follow-up sequences, pipeline tracking, and missed-call text-back.",
    tags: ["GoHighLevel", "Salesforce", "SMS"],
  },
  {
    icon: BarChart3,
    title: "Analytics & Reporting",
    desc: "Unified dashboards showing lead sources, automation ROI, social performance, and campaign attribution.",
    tags: ["Real-time", "Custom KPIs", "PDF Reports"],
  },
];

export default function Services() {
  return (
    <section id="services" className="section-pad max-w-7xl mx-auto px-5">
      <AnimatedSection className="text-center mb-14" scale>
        <p className="text-xs text-amber-400 uppercase tracking-widest font-semibold mb-3">
          Agency Services
        </p>
        <h2 className="text-4xl md:text-5xl font-black tracking-tight text-[var(--text-1)]">
          Done-For-You{" "}
          <span className="gradient-text">AI Services</span>
        </h2>
        <p className="text-[var(--text-2)] mt-4 max-w-xl mx-auto text-base">
          We build, launch, and manage your AI stack — so your business runs smarter without adding headcount.
        </p>
      </AnimatedSection>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {services.map(({ icon: Icon, title, desc, tags }, i) => (
          <AnimatedSection key={title} delay={i * 0.08} scale>
            <TiltCard className="h-full">
              <div className="glass glass-hover rounded-2xl p-6 h-full flex flex-col group cursor-default shimmer">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-500/10 border border-amber-500/20 flex items-center justify-center mb-5 group-hover:border-amber-500/50 group-hover:bg-amber-500/15 transition-all duration-300">
                  <Icon size={20} className="text-amber-400" />
                </div>

                <h3 className="text-lg font-bold mb-2 text-[var(--text-1)]">{title}</h3>
                <p className="text-[var(--text-2)] text-sm leading-relaxed flex-1 mb-5">{desc}</p>

                <div className="flex flex-wrap gap-2">
                  {tags.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2.5 py-1 rounded-full bg-amber-500/8 border border-amber-500/20 text-amber-500 dark:text-amber-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </TiltCard>
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
}
