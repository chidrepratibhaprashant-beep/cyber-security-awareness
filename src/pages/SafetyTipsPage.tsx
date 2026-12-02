import { useState } from "react";
import { Link } from "react-router-dom";
import {
  KeyRound,
  ShieldCheck,
  MessageSquareLock,
  RefreshCw,
  GlobeLock,
  EyeOff,
  CheckCircle2,
  ArrowRight
} from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { DAILY_SAFETY_TIPS, type SafetyTip } from "../data/tipsData";

const CATEGORY_ICON_MAP: Record<SafetyTip["category"], typeof KeyRound> = {
  "Strong Passwords": KeyRound,
  "Two-Factor Auth": ShieldCheck,
  "OTP Safety": MessageSquareLock,
  "Software Updates": RefreshCw,
  "Safe Browsing": GlobeLock,
  "Privacy Protection": EyeOff
};

const CATEGORIES: Array<"All" | SafetyTip["category"]> = [
  "All",
  "Strong Passwords",
  "Two-Factor Auth",
  "OTP Safety",
  "Software Updates",
  "Safe Browsing",
  "Privacy Protection"
];

export function SafetyTipsPage() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | SafetyTip["category"]>("All");

  const visibleTips =
    selectedCategory === "All"
      ? DAILY_SAFETY_TIPS
      : DAILY_SAFETY_TIPS.filter((tip) => tip.category === selectedCategory);

  return (
    <div className="space-y-8">
      <PageHeader
        badge="Daily Cyber Hygiene"
        title="Cyber Safety Tips for Everyday Digital Protection"
        subtitle="Practical habits that protect students and families from phishing, unauthorized transactions, and spyware — covering strong passwords, 2FA, OTP safety, updates, safe browsing, and privacy."
        accent="cyan"
        rightSlot={
          <Link
            to="/cyber-tools"
            className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-4 py-2.5 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/25 transition-colors"
          >
            <span>Open Safety Checklist</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter safety tips by category">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setSelectedCategory(category)}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold border transition-all cursor-pointer ${
              selectedCategory === category
                ? "border-cyan-400 bg-cyan-500/20 text-cyan-200"
                : "border-slate-800 bg-[#070d1f] text-slate-400 hover:border-slate-700 hover:text-slate-200"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Tips Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleTips.map((tip) => {
          const Icon = CATEGORY_ICON_MAP[tip.category];
          return (
            <article key={tip.id} className="cyber-card cyber-card-hover rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/35 bg-cyan-500/10 text-cyan-300">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="rounded-full border border-purple-400/30 bg-purple-500/10 px-3 py-0.5 font-mono text-[11px] text-purple-200">
                  {tip.category}
                </span>
              </div>

              <h2 className="font-display text-lg font-bold text-white">{tip.title}</h2>
              <p className="text-sm text-slate-300 leading-relaxed">{tip.summary}</p>

              <ul className="space-y-2 border-t border-slate-800 pt-3">
                {tip.actionableSteps.map((step) => (
                  <li key={step} className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </section>
    </div>
  );
}
