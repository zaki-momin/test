"use client";
import AnimatedSection from "@/components/ui/AnimatedSection";

const logos = [
  "Shopify", "HubSpot", "Zapier", "Slack", "Salesforce",
  "Meta Ads", "Google Ads", "Mailchimp", "Stripe", "Notion",
];

export default function TrustBar() {
  return (
    <section className="py-12 border-y border-white/5 relative overflow-hidden">
      <AnimatedSection className="text-center mb-8">
        <p className="text-xs text-slate-600 uppercase tracking-widest font-medium">
          Integrates with the tools you already use
        </p>
      </AnimatedSection>

      <div className="relative overflow-hidden">
        {/* Fade masks */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#0A0A0A] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#0A0A0A] to-transparent z-10 pointer-events-none" />

        <div className="marquee-inner flex items-center gap-12 whitespace-nowrap">
          {[...logos, ...logos].map((name, i) => (
            <div
              key={`${name}-${i}`}
              className="flex items-center gap-3 px-5 py-2.5 glass rounded-xl border border-white/5 flex-shrink-0"
            >
              <div className="w-2 h-2 rounded-full bg-amber-500/60" />
              <span className="text-sm font-medium text-slate-400">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
