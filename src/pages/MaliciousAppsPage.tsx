import { useState } from "react";
import {
  Smartphone,
  ShieldAlert,
  Lock,
  CheckSquare,
  Square,
  RotateCcw,
  CheckCircle2,
  AlertTriangle
} from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import {
  MALICIOUS_APP_CATEGORIES,
  SUSPICIOUS_BEHAVIORS,
  DANGEROUS_PERMISSIONS,
  APP_SAFETY_TIPS,
  APP_SAFETY_CHECKLIST
} from "../data/maliciousAppsData";
import { loadProgress, saveProgress } from "../utils/storage";

export function MaliciousAppsPage() {
  const [checkedIds, setCheckedIds] = useState<string[]>(() => loadProgress().appChecklistDone);

  const toggleItem = (id: string) => {
    const next = checkedIds.includes(id)
      ? checkedIds.filter((item) => item !== id)
      : [...checkedIds, id];
    setCheckedIds(next);
    saveProgress({ appChecklistDone: next });
  };

  const resetChecklist = () => {
    setCheckedIds([]);
    saveProgress({ appChecklistDone: [] });
  };

  const completionPct = Math.round((checkedIds.length / APP_SAFETY_CHECKLIST.length) * 100);

  return (
    <div className="space-y-10">
      <PageHeader
        badge="Module 03 • Malicious Application Awareness"
        title="Malicious Applications, Spyware & Fake .APK Threats"
        subtitle="Attackers disguise spyware and banking trojans as traffic challans, wedding invites, loan apps, or free modded apps. Once installed, they abuse mobile permissions to steal SMS OTPs, contacts, and banking credentials."
        accent="blue"
        rightSlot={
          <div className="rounded-xl border border-sky-400/35 bg-sky-500/10 px-4 py-3 text-center">
            <Smartphone className="h-7 w-7 text-sky-300 mx-auto mb-1" />
            <span className="block text-xs font-mono text-sky-200">Permission Guard</span>
          </div>
        }
      />

      {/* Threat Categories */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-white">
          Common Types of Malicious Mobile Applications
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {MALICIOUS_APP_CATEGORIES.map((cat) => (
            <div key={cat.title} className="cyber-card cyber-card-hover rounded-2xl p-5 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-white">{cat.title}</h3>
                <span className="rounded-full border border-sky-400/30 bg-sky-500/10 px-2.5 py-0.5 text-[11px] font-mono text-sky-300">
                  {cat.subtitle}
                </span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">{cat.description}</p>
              <div className="font-mono text-xs text-rose-300 bg-rose-950/30 border border-rose-500/20 rounded-lg px-3 py-1.5">
                {cat.exampleName}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Suspicious Behaviors & Dangerous Permissions */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 cyber-card rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2 text-amber-300">
            <AlertTriangle className="h-5 w-5" />
            <h2 className="font-display text-xl font-bold text-white">
              Signs of an Unsafe App
            </h2>
          </div>
          <ul className="space-y-3">
            {SUSPICIOUS_BEHAVIORS.map((behavior) => (
              <li
                key={behavior}
                className="rounded-xl border border-slate-800 bg-[#060b19] p-3.5 text-xs sm:text-sm text-slate-300 leading-relaxed flex items-start gap-2.5"
              >
                <span className="mt-1 h-2 w-2 rounded-full bg-rose-400 shrink-0" />
                <span>{behavior}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7 cyber-card rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2 text-cyan-300">
            <Lock className="h-5 w-5" />
            <h2 className="font-display text-xl font-bold text-white">
              Dangerous App Permissions Explained
            </h2>
          </div>
          <div className="space-y-3">
            {DANGEROUS_PERMISSIONS.map((perm) => (
              <div
                key={perm.permission}
                className="rounded-xl border border-slate-800 bg-[#060b19] p-4 space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <code className="font-mono text-xs sm:text-sm font-bold text-cyan-300">
                    {perm.permission}
                  </code>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-mono font-semibold border ${
                      perm.riskLevel === "Critical"
                        ? "border-rose-500/40 bg-rose-500/15 text-rose-300"
                        : "border-amber-500/40 bg-amber-500/15 text-amber-300"
                    }`}
                  >
                    {perm.riskLevel} Risk
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  <strong className="text-slate-200">Legitimate use:</strong> {perm.legitimateUse}
                </p>
                <p className="text-xs text-rose-200">
                  <strong>Malicious abuse:</strong> {perm.maliciousAbuse}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Tips */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-white">
          How to Stay Protected From Unsafe Applications
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {APP_SAFETY_TIPS.map((tip) => (
            <div key={tip.title} className="cyber-card rounded-2xl p-5 space-y-2">
              <ShieldAlert className="h-5 w-5 text-cyan-400" />
              <h3 className="font-display text-base font-bold text-white">{tip.title}</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{tip.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive App Safety Checklist */}
      <section className="cyber-card rounded-2xl p-6 sm:p-8 space-y-6 border-cyan-500/30">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-cyan-300">
              Interactive App Verification
            </span>
            <h2 className="font-display text-2xl font-bold text-white mt-1">
              Pre-Install App Safety Checklist
            </h2>
            <p className="text-sm text-slate-300 mt-1">
              Check off every safety step before trusting an application on your smartphone.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <div className="rounded-xl border border-cyan-400/30 bg-[#070d1f] px-4 py-2 text-center">
              <span className="block text-[11px] font-mono text-slate-400">VERIFIED</span>
              <span className="font-display text-lg font-bold text-cyan-300">
                {checkedIds.length} / {APP_SAFETY_CHECKLIST.length}
              </span>
            </div>
            <button
              type="button"
              onClick={resetChecklist}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-xs font-semibold text-slate-200 hover:border-cyan-400/50 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs text-slate-400">
            <span>Device App Hygiene Score</span>
            <span className="font-mono text-cyan-300">{completionPct}%</span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-sky-400 via-cyan-400 to-emerald-400 transition-all duration-300"
              style={{ width: `${completionPct}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {APP_SAFETY_CHECKLIST.map((item) => {
            const checked = checkedIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleItem(item.id)}
                className={`text-left rounded-xl border p-4 transition-all flex items-start gap-3 cursor-pointer ${
                  checked
                    ? "border-emerald-500/45 bg-emerald-500/10"
                    : "border-slate-800 bg-[#060b19] hover:border-cyan-400/40"
                }`}
              >
                {checked ? (
                  <CheckSquare className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <Square className="h-5 w-5 text-slate-500 shrink-0 mt-0.5" />
                )}
                <div>
                  <span
                    className={`block text-sm font-semibold ${
                      checked ? "text-emerald-100" : "text-white"
                    }`}
                  >
                    {item.label}
                  </span>
                  <span className="block text-xs text-slate-400 mt-1 leading-relaxed">
                    {item.detail}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {checkedIds.length === APP_SAFETY_CHECKLIST.length && (
          <div className="rounded-xl border border-emerald-400/40 bg-emerald-500/15 p-4 text-sm text-emerald-100 flex items-center gap-2.5">
            <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
            <span>
              All app safety checks verified! Keeping unknown `.apk` installs disabled and auditing
              permissions protects your phone against spyware and OTP theft.
            </span>
          </div>
        )}
      </section>
    </div>
  );
}
