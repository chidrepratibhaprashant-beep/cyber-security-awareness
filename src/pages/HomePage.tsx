import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ShieldAlert,
  Fish,
  VideoOff,
  Smartphone,
  ArrowRight,
  BrainCircuit,
  ShieldCheck,
  SearchCheck,
  Sparkles,
  CheckCircle2
} from "lucide-react";
import { HeroCyberIllustration, ModuleIllustration } from "../components/CyberIllustrations";
import { ReportCybercrimeSection } from "../components/ReportCybercrimeSection";
import { loadProgress, type AwarenessProgress } from "../utils/storage";

export function HomePage() {
  const [progress, setProgress] = useState<AwarenessProgress>(() => loadProgress());

  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  const readinessPercent = (() => {
    let points = 0;
    if (progress.phishingQuizScore !== null) points += 25;
    if (progress.digitalArrestSimDone) points += 25;
    if (progress.appChecklistDone.length >= 3) points += 25;
    if (progress.mainQuizBestScore !== null && progress.mainQuizBestScore >= 7) points += 25;
    return points;
  })();

  const scrollToThreats = () => {
    const el = document.getElementById("threat-modules");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl cyber-card p-6 sm:p-10 lg:p-12">
        <div className="pointer-events-none absolute -top-24 left-1/3 h-72 w-72 rounded-full bg-cyan-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-purple-600/15 blur-3xl" />

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider text-cyan-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Cyber Security Awareness Dashboard</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold leading-[1.14] tracking-tight text-white">
              Cyber Security Awareness Platform for{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-purple-400 bg-clip-text text-transparent">
                Phishing, Digital Arrest Scams, and Malicious Applications
              </span>
            </h1>

            <p className="font-mono text-sm sm:text-base font-semibold text-cyan-300 tracking-wide">
              “Think Before You Click. Stay Alert. Stay Secure.”
            </p>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              An interactive educational platform designed for students and the general public to
              understand how modern cybercriminals operate, recognize real-world warning signs, test
              suspicious URLs and messages safely, and take immediate protective action.
            </p>

            {/* Prominent CTA Buttons */}
            <div className="flex flex-wrap gap-3.5 pt-1">
              <button
                type="button"
                onClick={scrollToThreats}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 hover:from-cyan-400 hover:to-blue-500 transition-all cursor-pointer"
              >
                <ShieldAlert className="h-4 w-4" />
                <span>Explore Threats</span>
              </button>

              <Link
                to="/quiz"
                className="inline-flex items-center gap-2 rounded-xl border border-purple-400/45 bg-purple-500/15 px-5 py-3 text-sm font-semibold text-purple-200 hover:bg-purple-500/25 transition-all"
              >
                <BrainCircuit className="h-4 w-4" />
                <span>Test Your Knowledge</span>
              </Link>

              <Link
                to="/safety-tips"
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/35 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-cyan-200 hover:border-cyan-300 hover:bg-slate-800/80 transition-all"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>Stay Protected</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroCyberIllustration />
          </div>
        </div>

        {/* Dashboard Readiness Strip */}
        <div className="relative mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 border-t border-slate-800/80 pt-6">
          <div className="rounded-xl border border-slate-800 bg-[#070d1f]/90 p-4">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
              <span>Your Readiness Score</span>
              <span className="font-mono text-cyan-300 font-semibold">{readinessPercent}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden mt-2">
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 transition-all duration-500"
                style={{ width: `${readinessPercent}%` }}
              />
            </div>
            <p className="mt-2 text-[11px] text-slate-400">
              Complete modules, checklists & quiz to reach 100%.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#070d1f]/90 p-4 flex items-center justify-between">
            <div>
              <span className="text-xs text-slate-400 block">Phishing Mini-Quiz</span>
              <span className="font-display text-lg font-bold text-white">
                {progress.phishingQuizScore !== null
                  ? `${progress.phishingQuizScore}/${progress.phishingQuizTotal}`
                  : "Not Attempted"}
              </span>
            </div>
            <Fish className="h-7 w-7 text-cyan-400/80" />
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#070d1f]/90 p-4 flex items-center justify-between">
            <div>
              <span className="text-xs text-slate-400 block">Digital Arrest Sim</span>
              <span className="font-display text-lg font-bold text-white flex items-center gap-1.5">
                {progress.digitalArrestSimDone ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    <span>Completed</span>
                  </>
                ) : (
                  "Pending"
                )}
              </span>
            </div>
            <VideoOff className="h-7 w-7 text-purple-400/80" />
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#070d1f]/90 p-4 flex items-center justify-between">
            <div>
              <span className="text-xs text-slate-400 block">Cyber Awareness Quiz</span>
              <span className="font-display text-lg font-bold text-white">
                {progress.mainQuizBestScore !== null
                  ? `Best: ${progress.mainQuizBestScore}/${progress.mainQuizTotal}`
                  : "12 Questions"}
              </span>
            </div>
            <BrainCircuit className="h-7 w-7 text-sky-400/80" />
          </div>
        </div>
      </section>

      {/* Three Main Feature Cards */}
      <section id="threat-modules" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-cyan-400">
              Core Threat Modules
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
              Three Major Cyber Threats You Must Know
            </h2>
          </div>
          <Link
            to="/cyber-tools"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300 hover:text-cyan-200"
          >
            <SearchCheck className="h-4 w-4" />
            <span>Open Interactive URL & Message Analyzers</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Card 1: Phishing Awareness */}
          <article className="cyber-card cyber-card-hover rounded-2xl p-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-500/10 px-3 py-1 text-xs font-mono text-cyan-300">
                  <Fish className="h-3.5 w-3.5" />
                  Module 01
                </span>
                <span className="text-xs text-slate-400">Emails • SMS • Links</span>
              </div>

              <div className="flex justify-center py-2">
                <ModuleIllustration variant="phishing" />
              </div>

              <h3 className="font-display text-xl font-bold text-white">Phishing Awareness</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Learn how attackers impersonate banks, colleges, and couriers using lookalike URLs,
                urgent KYC alerts, and fake cashback links to steal OTPs and passwords.
              </p>

              <ul className="space-y-1.5 text-xs text-slate-400">
                <li>• Realistic suspicious SMS & email examples</li>
                <li>• Red-flag inspector for URLs & attachments</li>
                <li>• Interactive Legitimate vs. Suspicious quiz</li>
              </ul>
            </div>

            <Link
              to="/phishing"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/10 px-4 py-2.5 text-sm font-semibold text-cyan-200 hover:bg-cyan-500/20 transition-colors"
            >
              <span>Explore Phishing Awareness</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </article>

          {/* Card 2: Digital Arrest Scam Awareness */}
          <article className="cyber-card cyber-card-hover rounded-2xl p-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-400/35 bg-purple-500/10 px-3 py-1 text-xs font-mono text-purple-300">
                  <VideoOff className="h-3.5 w-3.5" />
                  Module 02
                </span>
                <span className="text-xs text-slate-400">Fake Police • Video Calls</span>
              </div>

              <div className="flex justify-center py-2">
                <ModuleIllustration variant="arrest" />
              </div>

              <h3 className="font-display text-xl font-bold text-white">
                Digital Arrest Scam Awareness
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Understand how scammers impersonate Police, CBI, Customs, and RBI officials on video
                calls using fake warrants — and why “Digital Arrest” does not exist in Indian law.
              </p>

              <ul className="space-y-1.5 text-xs text-slate-400">
                <li>• Breakdown of fake legal notices & intimidation</li>
                <li>• Clear safety steps & Indian legal facts</li>
                <li>• Interactive 3-stage scam call simulation</li>
              </ul>
            </div>

            <Link
              to="/digital-arrest"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl border border-purple-400/40 bg-purple-500/10 px-4 py-2.5 text-sm font-semibold text-purple-200 hover:bg-purple-500/20 transition-colors"
            >
              <span>Explore Digital Arrest Scams</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </article>

          {/* Card 3: Malicious Application Detection */}
          <article className="cyber-card cyber-card-hover rounded-2xl p-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/35 bg-sky-500/10 px-3 py-1 text-xs font-mono text-sky-300">
                  <Smartphone className="h-3.5 w-3.5" />
                  Module 03
                </span>
                <span className="text-xs text-slate-400">Spyware • Fake APKs</span>
              </div>

              <div className="flex justify-center py-2">
                <ModuleIllustration variant="apps" />
              </div>

              <h3 className="font-display text-xl font-bold text-white">
                Malicious Application Detection
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Spot spyware, banking trojans, fake E-Challan .APK files, and apps requesting
                dangerous SMS or Accessibility permissions before they compromise your device.
              </p>

              <ul className="space-y-1.5 text-xs text-slate-400">
                <li>• Dangerous permission & behavior guide</li>
                <li>• Safe app store & developer checks</li>
                <li>• Interactive App Safety Checklist</li>
              </ul>
            </div>

            <Link
              to="/malicious-apps"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl border border-sky-400/40 bg-sky-500/10 px-4 py-2.5 text-sm font-semibold text-sky-200 hover:bg-sky-500/20 transition-colors"
            >
              <span>Explore Malicious Apps</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </article>
        </div>
      </section>

      {/* Interactive Tools Highlight Banner */}
      <section className="rounded-2xl cyber-card p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-wider text-cyan-300">
            Hands-On Lab
          </span>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
            Practice With Our Local URL & Message Risk Analyzers
          </h2>
          <p className="text-sm text-slate-300">
            Paste a suspicious URL or message to inspect common phishing, digital arrest, and APK
            warning signs safely inside your browser — without opening any external links.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <Link
            to="/cyber-tools"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white hover:opacity-95 transition-opacity"
          >
            <SearchCheck className="h-4 w-4" />
            <span>Launch Cyber Tools</span>
          </Link>
          <Link
            to="/quiz"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-200 hover:border-cyan-400/50"
          >
            <span>Take 12-Question Quiz</span>
          </Link>
        </div>
      </section>

      {/* Report Cybercrime Banner */}
      <ReportCybercrimeSection compact />
    </div>
  );
}
