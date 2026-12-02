import { useState } from "react";
import { Link } from "react-router-dom";
import {
  VideoOff,
  Scale,
  PhoneOff,
  Ban,
  ShieldAlert,
  AlertOctagon,
  CheckCircle2,
  XCircle,
  RotateCcw,
  ArrowRight,
  UserX
} from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import {
  IMPERSONATED_AGENCIES,
  DIGITAL_ARREST_TACTICS,
  DIGITAL_ARREST_SIMULATION
} from "../data/digitalArrestData";
import { saveProgress } from "../utils/storage";

const SAFETY_RULES = [
  {
    icon: Ban,
    title: "Do NOT Transfer Money",
    desc: "Never send money for 'verification', 'escrow audit', or 'bail' to any bank account or UPI ID."
  },
  {
    icon: ShieldAlert,
    title: "Do NOT Share OTPs or Banking Details",
    desc: "Refuse to share Aadhaar, PAN, CVV, NetBanking passwords, OTPs, or screen-share access."
  },
  {
    icon: PhoneOff,
    title: "Disconnect Suspicious Calls Immediately",
    desc: "Real police do not arrest over WhatsApp/Skype. Hang up, block the caller, and talk to family."
  },
  {
    icon: ArrowRight,
    title: "Report Cybercrime Immediately",
    desc: "Call 1930 or report at https://cybercrime.gov.in with screenshots and caller numbers."
  }
];

export function DigitalArrestPage() {
  const [stepIndex, setStepIndex] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<number, string>>({});

  const currentStep = DIGITAL_ARREST_SIMULATION[stepIndex];
  const chosenOptionId = selectedOptions[currentStep.id];
  const chosenOption = currentStep.options.find((o) => o.id === chosenOptionId);
  const allCompleted = Object.keys(selectedOptions).length === DIGITAL_ARREST_SIMULATION.length;

  const handleChooseOption = (stepId: number, optionId: string) => {
    if (selectedOptions[stepId]) return;
    const next = { ...selectedOptions, [stepId]: optionId };
    setSelectedOptions(next);
    if (Object.keys(next).length === DIGITAL_ARREST_SIMULATION.length) {
      saveProgress({ digitalArrestSimDone: true });
    }
  };

  const resetSimulation = () => {
    setSelectedOptions({});
    setStepIndex(0);
  };

  const safeDecisionsCount = DIGITAL_ARREST_SIMULATION.filter((step) => {
    const id = selectedOptions[step.id];
    return step.options.find((o) => o.id === id)?.isSafe;
  }).length;

  return (
    <div className="space-y-10">
      <PageHeader
        badge="Module 02 • Digital Arrest Scam Awareness"
        title="Digital Arrest Scams: Fake Police & Video-Call Extortion"
        subtitle="A 'Digital Arrest' scam is a psychological extortion fraud where criminals impersonate Police, CBI, Customs, or RBI officers on phone or video calls, falsely accusing victims of crimes and pressuring them to stay on camera and transfer money."
        accent="purple"
        rightSlot={
          <div className="rounded-xl border border-purple-400/35 bg-purple-500/10 px-4 py-3 text-center">
            <VideoOff className="h-7 w-7 text-purple-300 mx-auto mb-1" />
            <span className="block text-xs font-mono text-purple-200">3-Stage Simulation</span>
          </div>
        }
      />

      {/* Critical Legal Fact Banner */}
      <section className="rounded-2xl border-2 border-rose-500/50 bg-gradient-to-r from-rose-950/60 via-[#160b24] to-purple-950/50 p-6 sm:p-7">
        <div className="flex flex-col sm:flex-row items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-rose-400/50 bg-rose-500/20 text-rose-300">
            <Scale className="h-6 w-6" />
          </div>
          <div className="space-y-2">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-rose-300">
              Official Legal Fact — Know Your Rights
            </span>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
              There is NO legal procedure called “Digital Arrest” in India.
            </h2>
            <p className="text-sm text-slate-200 leading-relaxed">
              No Indian law enforcement agency — Police, CBI, ED, NCB, Customs, RBI, or any Court —
              ever conducts interrogations, issues arrest warrants, confines citizens on WhatsApp/Skype
              video calls, or demands money transfers for “verification”. Any such call is 100% a scam.
            </p>
          </div>
        </div>
      </section>

      {/* Who Scammers Impersonate */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-white">
          How Scammers Impersonate Authorities
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {IMPERSONATED_AGENCIES.map((agency) => (
            <div key={agency.name} className="cyber-card cyber-card-hover rounded-2xl p-5 space-y-2.5">
              <div className="flex items-center gap-2.5">
                <UserX className="h-5 w-5 text-purple-400" />
                <h3 className="font-display text-base font-bold text-white">{agency.name}</h3>
              </div>
              <p className="text-sm text-slate-300">{agency.pretext}</p>
              <p className="rounded-lg border border-purple-500/20 bg-purple-500/10 px-3 py-2 text-xs text-purple-200">
                <strong>Common Prop:</strong> {agency.propUsed}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Common Tactics */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-white">
          Common Psychological & Technical Tactics
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {DIGITAL_ARREST_TACTICS.map((tactic) => (
            <div key={tactic.title} className="cyber-card rounded-2xl p-5 space-y-3">
              <div className="flex items-center gap-2 text-amber-300">
                <AlertOctagon className="h-5 w-5 shrink-0" />
                <h3 className="font-display text-base font-bold text-white">{tactic.title}</h3>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">{tactic.description}</p>
              <div className="rounded-lg border border-rose-500/25 bg-rose-500/10 px-3 py-2 text-xs text-rose-200">
                <strong>Reality Check:</strong> {tactic.redFlag}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Safety Instructions */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-white">
          4 Immediate Safety Rules If You Receive Such a Call
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SAFETY_RULES.map((rule) => {
            const Icon = rule.icon;
            return (
              <div key={rule.title} className="cyber-card rounded-2xl p-5 space-y-3 border-emerald-500/20">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/35 bg-emerald-500/10 text-emerald-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-base font-bold text-white">{rule.title}</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{rule.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive Simulated Scam Scenario */}
      <section className="cyber-card rounded-2xl p-6 sm:p-8 space-y-6 border-purple-500/35">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-purple-300">
              Educational Simulated Scam Scenario
            </span>
            <h2 className="font-display text-2xl font-bold text-white mt-1">
              Walkthrough: How a Digital Arrest Call Unfolds
            </h2>
            <p className="text-sm text-slate-300 mt-1">
              Examine each stage of a simulated scam call, spot the warning signs, and choose the safest response.
            </p>
          </div>
          <button
            type="button"
            onClick={resetSimulation}
            className="inline-flex items-center gap-1.5 self-start rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-purple-400/50 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Restart Scenario</span>
          </button>
        </div>

        {/* Stage Tabs */}
        <div className="flex flex-wrap gap-2">
          {DIGITAL_ARREST_SIMULATION.map((step, idx) => {
            const done = !!selectedOptions[step.id];
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setStepIndex(idx)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold border transition-all cursor-pointer ${
                  idx === stepIndex
                    ? "border-purple-400 bg-purple-500/20 text-purple-100"
                    : done
                      ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-200"
                      : "border-slate-800 bg-[#060b19] text-slate-400 hover:text-slate-200"
                }`}
              >
                Stage {step.id} {done ? "✓" : ""}
              </button>
            );
          })}
        </div>

        {/* Active Stage Card */}
        <div className="rounded-2xl border border-slate-800 bg-[#050914] p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-lg font-bold text-white">{currentStep.stageTitle}</h3>
            <span className="rounded-full border border-rose-500/35 bg-rose-500/10 px-3 py-1 font-mono text-[11px] text-rose-300">
              {currentStep.callerLabel}
            </span>
          </div>

          <div className="rounded-xl border border-purple-500/25 bg-purple-950/20 p-4 space-y-2">
            <span className="block font-mono text-[11px] uppercase tracking-wider text-purple-300">
              Simulated Scammer Dialogue
            </span>
            <p className="text-sm sm:text-base italic text-slate-100 leading-relaxed">
              {currentStep.scammerDialogue}
            </p>
            <p className="text-xs text-amber-300 pt-1">
              <strong>Tactic Observed:</strong> {currentStep.visualNotice}
            </p>
          </div>

          <div className="rounded-xl border border-amber-500/25 bg-amber-500/5 p-4 space-y-2">
            <span className="block text-xs font-bold uppercase tracking-wider text-amber-300">
              Warning Signs in This Stage
            </span>
            <ul className="space-y-1 text-xs sm:text-sm text-slate-300">
              {currentStep.warningSigns.map((w) => (
                <li key={w} className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold">•</span>
                  <span>{w}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            <span className="block text-xs font-semibold uppercase tracking-wider text-cyan-300">
              How Should You Respond?
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {currentStep.options.map((opt) => {
                const isSelected = chosenOptionId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={!!chosenOptionId}
                    onClick={() => handleChooseOption(currentStep.id, opt.id)}
                    className={`text-left rounded-xl border p-4 text-sm transition-all cursor-pointer disabled:cursor-default ${
                      isSelected
                        ? opt.isSafe
                          ? "border-emerald-400 bg-emerald-500/15 text-emerald-100"
                          : "border-rose-400 bg-rose-500/15 text-rose-100"
                        : "border-slate-700 bg-[#080f24] text-slate-200 hover:border-cyan-400/50"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {chosenOption && (
            <div
              className={`rounded-xl border p-4 text-sm space-y-2 ${
                chosenOption.isSafe
                  ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-100"
                  : "border-rose-500/40 bg-rose-500/10 text-rose-100"
              }`}
            >
              <div className="flex items-center gap-2 font-bold">
                {chosenOption.isSafe ? (
                  <>
                    <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                    <span>Safe Decision!</span>
                  </>
                ) : (
                  <>
                    <XCircle className="h-5 w-5 text-rose-400" />
                    <span>Unsafe Decision — Scam Trap</span>
                  </>
                )}
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {chosenOption.feedback}
              </p>

              {stepIndex < DIGITAL_ARREST_SIMULATION.length - 1 && (
                <button
                  type="button"
                  onClick={() => setStepIndex((i) => i + 1)}
                  className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-purple-500 px-3.5 py-2 text-xs font-semibold text-white hover:bg-purple-400 cursor-pointer"
                >
                  <span>Next Stage</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          )}
        </div>

        {allCompleted && (
          <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-emerald-100">
            <span>
              Scenario Complete! Safe choices made:{" "}
              <strong>
                {safeDecisionsCount} / {DIGITAL_ARREST_SIMULATION.length}
              </strong>
              . Remember: Hang up, verify, and report on <strong>1930</strong>.
            </span>
            <Link
              to="/report"
              className="inline-flex items-center gap-1.5 rounded-lg bg-rose-500 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-400 shrink-0"
            >
              <span>View 1930 Reporting Guide</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
