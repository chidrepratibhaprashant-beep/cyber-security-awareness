import { useState } from "react";
import {
  Fish,
  AlertTriangle,
  Link2Off,
  Clock,
  Paperclip,
  KeyRound,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  RotateCcw,
  ShieldCheck
} from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import {
  PHISHING_EXAMPLES,
  PHISHING_WARNING_SIGNS,
  PHISHING_QUIZ_ITEMS
} from "../data/phishingData";
import { saveProgress } from "../utils/storage";

const WARNING_ICONS = [Link2Off, Clock, Paperclip, KeyRound];

export function PhishingPage() {
  const [revealedExampleIds, setRevealedExampleIds] = useState<Record<string, boolean>>({
    "phish-bank-kyc": true
  });

  // Phishing identification mini-quiz state
  const [answers, setAnswers] = useState<Record<string, "suspicious" | "legitimate">>({});

  const toggleExample = (id: string) => {
    setRevealedExampleIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSelectVerdict = (itemId: string, choice: "suspicious" | "legitimate") => {
    if (answers[itemId]) return; // lock once answered so feedback stays clear
    const next = { ...answers, [itemId]: choice };
    setAnswers(next);

    if (Object.keys(next).length === PHISHING_QUIZ_ITEMS.length) {
      const score = PHISHING_QUIZ_ITEMS.filter((q) => next[q.id] === q.verdict).length;
      saveProgress({ phishingQuizScore: score, phishingQuizTotal: PHISHING_QUIZ_ITEMS.length });
    }
  };

  const resetPhishingQuiz = () => {
    setAnswers({});
  };

  const answeredCount = Object.keys(answers).length;
  const correctCount = PHISHING_QUIZ_ITEMS.filter((q) => answers[q.id] === q.verdict).length;

  return (
    <div className="space-y-10">
      <PageHeader
        badge="Module 01 • Phishing Awareness"
        title="Phishing Attacks: Spot Fake Emails, SMS & Links"
        subtitle="Phishing is a cyberattack where criminals disguise themselves as trusted banks, universities, delivery services, or government agencies via email, SMS (smishing), WhatsApp, or cloned websites to steal passwords, OTPs, and money."
        accent="cyan"
        rightSlot={
          <div className="rounded-xl border border-cyan-400/30 bg-cyan-500/10 px-4 py-3 text-center">
            <Fish className="h-7 w-7 text-cyan-300 mx-auto mb-1" />
            <span className="block text-xs font-mono text-cyan-200">6 Quiz Samples</span>
          </div>
        }
      />

      {/* Warning Signs Grid */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-white">
          4 Key Warning Signs of Phishing
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PHISHING_WARNING_SIGNS.map((sign, idx) => {
            const Icon = WARNING_ICONS[idx % WARNING_ICONS.length];
            return (
              <div key={sign.title} className="cyber-card cyber-card-hover rounded-2xl p-5 space-y-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-base font-bold text-white">{sign.title}</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {sign.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Realistic Educational Examples */}
      <section className="space-y-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-cyan-400">
            Interactive Threat Inspector
          </span>
          <h2 className="font-display text-2xl font-bold text-white mt-1">
            Realistic Educational Examples of Suspicious Messages
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Inspect each simulated scam message below and toggle the red-flag breakdown to see how attackers deceive victims.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {PHISHING_EXAMPLES.map((ex) => {
            const isRevealed = !!revealedExampleIds[ex.id];
            return (
              <div key={ex.id} className="cyber-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-rose-400/35 bg-rose-500/10 px-3 py-0.5 text-xs font-mono text-rose-300">
                      {ex.channel} Simulation
                    </span>
                    <span className="font-mono text-xs text-slate-400 truncate max-w-[240px]">
                      From: {ex.sender}
                    </span>
                  </div>

                  <div className="rounded-xl border border-slate-800 bg-[#050914] p-4 space-y-2">
                    <div className="text-xs font-semibold text-amber-300">{ex.subjectOrHeader}</div>
                    <p className="text-sm text-slate-200 leading-relaxed">{ex.body}</p>
                    <div className="pt-1 font-mono text-xs text-rose-300 break-all bg-rose-950/30 border border-rose-500/20 rounded-lg px-2.5 py-1.5">
                      Simulated Fake URL: {ex.fakeUrl}
                    </div>
                  </div>

                  {isRevealed && (
                    <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 space-y-2.5">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
                        <AlertTriangle className="h-4 w-4" />
                        <span>Detected Red Flags</span>
                      </div>
                      <ul className="space-y-1.5 text-xs text-slate-200">
                        {ex.redFlags.map((flag) => (
                          <li key={flag} className="flex items-start gap-2">
                            <span className="text-amber-400 font-bold">•</span>
                            <span>{flag}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="pt-2 border-t border-amber-500/20 text-xs text-emerald-300 flex items-start gap-2">
                        <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5" />
                        <span>
                          <strong>Safe Action:</strong> {ex.safeAction}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => toggleExample(ex.id)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-500/10 px-4 py-2 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/20 transition-colors cursor-pointer"
                >
                  {isRevealed ? (
                    <>
                      <EyeOff className="h-4 w-4" />
                      <span>Hide Red Flags</span>
                    </>
                  ) : (
                    <>
                      <Eye className="h-4 w-4" />
                      <span>Inspect Red Flags</span>
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Phishing Identification Quiz */}
      <section className="cyber-card rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-purple-300">
              Interactive Practice
            </span>
            <h2 className="font-display text-2xl font-bold text-white mt-1">
              Phishing Identification Quiz: Legitimate or Suspicious?
            </h2>
            <p className="text-sm text-slate-300 mt-1">
              Evaluate each sample message below and get instant feedback with the reasoning.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <div className="rounded-xl border border-cyan-400/30 bg-[#070d1f] px-4 py-2 text-center">
              <span className="block text-[11px] font-mono text-slate-400">SCORE</span>
              <span className="font-display text-lg font-bold text-cyan-300">
                {correctCount} / {PHISHING_QUIZ_ITEMS.length}
              </span>
            </div>
            <button
              type="button"
              onClick={resetPhishingQuiz}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-xs font-semibold text-slate-200 hover:border-cyan-400/50 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {PHISHING_QUIZ_ITEMS.map((item, idx) => {
            const chosen = answers[item.id];
            const isCorrect = chosen === item.verdict;
            return (
              <div
                key={item.id}
                className="rounded-xl border border-slate-800 bg-[#060b19] p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-cyan-300">
                    Sample #{idx + 1} • {item.channel}
                  </span>
                  <span className="font-mono text-xs text-slate-400">Sender: {item.sender}</span>
                </div>

                {item.subject && (
                  <div className="text-xs font-semibold text-slate-200">Subject: {item.subject}</div>
                )}

                <p className="rounded-lg border border-slate-800/90 bg-[#040711] p-3.5 text-sm text-slate-100 leading-relaxed">
                  {item.message}
                </p>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    disabled={!!chosen}
                    onClick={() => handleSelectVerdict(item.id, "legitimate")}
                    className={`rounded-lg px-4 py-2 text-xs font-semibold border transition-all cursor-pointer disabled:cursor-default ${
                      chosen === "legitimate"
                        ? item.verdict === "legitimate"
                          ? "border-emerald-400 bg-emerald-500/20 text-emerald-200"
                          : "border-rose-400 bg-rose-500/20 text-rose-200"
                        : "border-slate-700 bg-slate-900 text-slate-200 hover:border-emerald-400/50"
                    }`}
                  >
                    Legitimate Message
                  </button>

                  <button
                    type="button"
                    disabled={!!chosen}
                    onClick={() => handleSelectVerdict(item.id, "suspicious")}
                    className={`rounded-lg px-4 py-2 text-xs font-semibold border transition-all cursor-pointer disabled:cursor-default ${
                      chosen === "suspicious"
                        ? item.verdict === "suspicious"
                          ? "border-emerald-400 bg-emerald-500/20 text-emerald-200"
                          : "border-rose-400 bg-rose-500/20 text-rose-200"
                        : "border-slate-700 bg-slate-900 text-slate-200 hover:border-rose-400/50"
                    }`}
                  >
                    Suspicious / Phishing
                  </button>
                </div>

                {chosen && (
                  <div
                    className={`rounded-xl border p-3.5 text-xs space-y-1 ${
                      isCorrect
                        ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-100"
                        : "border-rose-500/35 bg-rose-500/10 text-rose-100"
                    }`}
                  >
                    <div className="flex items-center gap-2 font-bold">
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                          <span>
                            Correct! Answer: {item.verdict === "suspicious" ? "Suspicious / Phishing" : "Legitimate"}
                          </span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-4 w-4 text-rose-400" />
                          <span>
                            Incorrect — Correct Answer:{" "}
                            {item.verdict === "suspicious" ? "Suspicious / Phishing" : "Legitimate"}
                          </span>
                        </>
                      )}
                    </div>
                    <p className="text-slate-200 leading-relaxed">{item.explanation}</p>
                    <p className="font-mono text-[11px] text-cyan-300">Key Clue: {item.keyClue}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {answeredCount === PHISHING_QUIZ_ITEMS.length && (
          <div className="rounded-xl border border-cyan-400/40 bg-cyan-500/10 p-4 text-sm text-cyan-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span>
              Completed! You identified <strong>{correctCount}</strong> out of{" "}
              <strong>{PHISHING_QUIZ_ITEMS.length}</strong> messages accurately.
            </span>
            <button
              type="button"
              onClick={resetPhishingQuiz}
              className="rounded-lg bg-cyan-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-cyan-400 cursor-pointer"
            >
              Try Again
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
