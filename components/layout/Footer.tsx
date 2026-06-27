import Link from "next/link";
import { Zap, Share2, Link2, Rss, ExternalLink } from "lucide-react";

const footerLinks = {
  Services: ["AI Automation", "Social Media AI", "Chatbot Build", "CRM Integration", "Web Development"],
  Platform: ["AI Content", "Scheduler", "Analytics", "Team Collaboration", "White Label"],
  Company: ["About", "Blog", "Case Studies", "Careers", "Press"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy", "GDPR"],
};

const socials = [
  { icon: Share2, label: "Twitter / X", href: "#" },
  { icon: Link2, label: "LinkedIn", href: "#" },
  { icon: Rss, label: "Instagram", href: "#" },
  { icon: ExternalLink, label: "YouTube", href: "#" },
];

export default function Footer() {
  return (
    <footer className="border-t border-amber-500/10 bg-[#080808] mt-0">
      <div className="max-w-7xl mx-auto px-5 pt-16 pb-8">
        {/* Top row */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10 mb-16">
          {/* Brand */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
                <Zap size={16} className="text-black" />
              </div>
              <span className="text-xl font-bold">
                Nexa<span className="gradient-text">Flow</span>
              </span>
            </Link>
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
              AI automation and social media intelligence for businesses that want to grow faster — without doing more.
            </p>
            <div className="flex items-center gap-3 mt-6">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-8 h-8 rounded-lg glass glass-hover flex items-center justify-center text-slate-400 hover:text-amber-400 transition-colors"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, items]) => (
            <div key={category}>
              <h4 className="text-xs font-semibold text-amber-400 uppercase tracking-widest mb-4">
                {category}
              </h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm text-slate-500 hover:text-slate-200 transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom row */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-600 text-xs">
            © {new Date().getFullYear()} NexaFlow. All rights reserved.
          </p>
          <p className="text-slate-700 text-xs">
            Built with AI. Powered by ambition.
          </p>
        </div>
      </div>
    </footer>
  );
}
