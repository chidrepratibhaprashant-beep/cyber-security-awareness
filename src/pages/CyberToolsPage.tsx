import { useState, type FormEvent } from "react";
import {
  SearchCheck,
  AlertTriangle,
  Link2,
  MessageSquareWarning,
  ShieldAlert,
  CheckSquare,
  Square,
  RotateCcw,
  Info
} from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import {
  analyzeUrlPattern,
  analyzeMessagePattern,
  CYBER_SAFETY_CHECKLIST_ITEMS,
  type UrlAnalysisResult,
  type MessageAnalysisResult
} from "../utils/analyzers";
import { loadProgress, saveProgress } from "../utils/storage";

const SAMPLE_URLS = [
  { label: "Phishing Bank URL", value: "http://sbi-kyc-verify-now.xyz/login?otp=true" },
  { label: "IP-Based APK Link", value: "http://192.168.10.45/RTO_Challan_2026.apk" },
  { label: "Deceptive Subdomain", value: "https://hdfcbank.com-login-verify.info/auth" },
  { label: "Official Govt Portal", value: "https://cybercrime.gov.in" }
];

const SAMPLE_MESSAGES = [
  {
    label: "Phishing KYC SMS",
    value:
      "URGENT: Your bank account KYC has expired today. Your account will be BLOCKED within 2 hours. Click http://sbi-kyc-verify-now.xyz/login and enter your PAN & OTP immediately."
  },
  {
    label: "Digital Arrest Threat",
    value:
      "This is Mumbai CBI & Customs. A narcotics parcel is linked to your Aadhaar. You are under Digital Arrest. Do not disconnect this video call and transfer ₹50,000 to RBI verification account."
  },
  {
    label: "Malicious APK Lure",
    value:
      "Pending Traffic E-Challan ₹2,000. Download eChallan_Photo.apk from http://192.168.45.12/challan.apk and enable unknown sources to view violation."
  },
  {
    label: "Standard Bank Alert",
    value:
      "Dear Customer, INR 450.00 debited from A/c XX3219 via UPI Ref 4331098211. If not authorized by you, call your bank's official toll-free helpline."
  }
];

export function CyberToolsPage() {
  // URL Checker state
  const [urlInput, setUrlInput] = useState("");
  const [urlError, setUrlError] = useState<string | null>(null);
  const [urlResult, setUrlResult] = useState<UrlAnalysisResult | null>(null);

  // Message Analyzer state
  const [msgInput, setMsgInput] = useState("");
  const [msgError, setMsgError] = useState<string | null>(null);
  const [msgResult, setMsgResult] = useState<MessageAnalysisResult | null>(null);

  // Cyber Safety Checklist state
  const [checklistDone, setChecklistDone] = useState<string[]>(
    () => loadProgress().cyberChecklistDone
  );

  const handleAnalyzeUrl = (e: FormEvent) => {
    e.preventDefault();
    const res = analyzeUrlPattern(urlInput);
    if ("error" in res) {
      setUrlError(res.error);
      setUrlResult(null);
    } else {
      setUrlError(null);
      setUrlResult(res);
    }
  };

  const handleAnalyzeMessage = (e: FormEvent) => {
    e.preventDefault();
    const res = analyzeMessagePattern(msgInput);
    if ("error" in res) {
      setMsgError(res.error);
      setMsgResult(null);
    } else {
      setMsgError(null);
      setMsgResult(res);
    }
  };

  const toggleChecklist = (id: string) => {
    const next = checklistDone.includes(id)
      ? checklistDone.filter((item) => item !== id)
      : [...checklistDone, id];
    setChecklistDone(next);
    saveProgress({ cyberChecklistDone: next });
  };

  const resetChecklist = () => {
    setChecklistDone([]);
    saveProgress({ cyberChecklistDone: [] });
  };

  const riskBadgeClass = (level: "high" | "moderate" | "low") => {
    if (level === "high") return "border-rose-500/45 bg-rose-500/15 text-rose-200";
    if (level === "moderate") return "border-amber-500/45 bg-amber-500/15 text-amber-200";
    return "border-cyan-500/45 bg-cyan-500/15 text-cyan-200";
  };

  return (
    <div className="space-y-10">
      <PageHeader
        badge="Interactive Cyber Safety Tools"
        title="Suspicious URL Checker, Message Analyzer & Safety Checklist"
        subtitle="Test suspicious links and text messages safely inside your browser using local pattern-based analysis. No submitted URL is ever opened, fetched, or executed."
        accent="cyan"
        rightSlot={
          <div className="rounded-xl border border-cyan-400/35 bg-cyan-500/10 px-4 py-3 text-center">
            <SearchCheck className="h-7 w-7 text-cyan-300 mx-auto mb-1" />
            <span className="block text-xs font-mono text-cyan-200">100% Local Analysis</span>
          </div>
        }
      />

      {/* Educational Disclaimer */}
      <div className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 sm:p-5 flex items-start gap-3">
        <AlertTriangle className="h-5 w-5 text-amber-300 shrink-0 mt-0.5" />
        <div className="text-xs sm:text-sm text-amber-100 leading-relaxed">
          <strong>Educational Checker Notice:</strong> Both tools below use safe, offline
          pattern-based heuristics to highlight common scam indicators. They{" "}
          <strong>never open or scan live external websites</strong> and{" "}
          <strong>cannot guarantee that any URL or message is safe</strong>. Always verify through
          official apps or portals.
        </div>
      </div>

      {/* Tools Grid: URL Checker + Message Analyzer */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Tool 1: Suspicious URL Awareness Checker */}
        <section className="cyber-card rounded-2xl p-6 space-y-5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/35 bg-cyan-500/10 text-cyan-300">
              <Link2 className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-white">
                Suspicious URL Awareness Checker
              </h2>
              <p className="text-xs text-slate-400">
                Inspects protocol, lookalike brands, IP hosts, TLDs & APK lures locally
              </p>
            </div>
          </div>

          {/* Quick Samples */}
          <div className="space-y-1.5">
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
              Try a Sample URL:
            </span>
            <div className="flex flex-wrap gap-2">
              {SAMPLE_URLS.map((s) => (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => {
                    setUrlInput(s.value);
                    setUrlError(null);
                  }}
                  className="rounded-lg border border-slate-700 bg-slate-900/90 px-2.5 py-1 text-xs text-cyan-200 hover:border-cyan-400/50 cursor-pointer"
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleAnalyzeUrl} className="space-y-3">
            <label htmlFor="url-checker-input" className="block text-xs font-semibold text-slate-300">
              Enter URL to inspect (will NOT be opened):
            </label>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                id="url-checker-input"
                type="text"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="e.g., http://sbi-kyc-verify-now.xyz/login"
                className="flex-1 rounded-xl border border-slate-700 bg-[#050914] px-4 py-2.5 font-mono text-xs sm:text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:from-cyan-400 hover:to-blue-500 transition-all cursor-pointer shrink-0"
              >
                Analyze URL
              </button>
            </div>
            {urlError && (
              <p className="text-xs text-rose-300" role="alert">
                {urlError}
              </p>
            )}
          </form>

          {urlResult && (
            <div className="rounded-xl border border-slate-800 bg-[#050914] p-4 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${riskBadgeClass(
                    urlResult.riskLevel
                  )}`}
                >
                  <ShieldAlert className="h-3.5 w-3.5" />
                  <span>{urlResult.summary}</span>
                </span>
                <span className="font-mono text-xs text-slate-400">
                  Pattern Score: {urlResult.score}/100
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                <div className="rounded-lg border border-slate-800 bg-[#080e20] px-3 py-2">
                  <span className="text-slate-400">Hostname: </span>
                  <span className="text-cyan-300 break-all">{urlResult.hostname}</span>
                </div>
                <div className="rounded-lg border border-slate-800 bg-[#080e20] px-3 py-2">
                  <span className="text-slate-400">Protocol: </span>
                  <span className="text-slate-200">{urlResult.protocol}</span>
                </div>
              </div>

              <div className="space-y-2">
                {urlResult.findings.map((f) => (
                  <div
                    key={f.label}
                    className={`rounded-lg border p-3 text-xs space-y-1 ${
                      f.severity === "danger"
                        ? "border-rose-500/35 bg-rose-500/10 text-rose-100"
                        : f.severity === "warning"
                          ? "border-amber-500/35 bg-amber-500/10 text-amber-100"
                          : "border-cyan-500/35 bg-cyan-500/10 text-cyan-100"
                    }`}
                  >
                    <div className="font-semibold">{f.label}</div>
                    <p className="text-slate-200">{f.detail}</p>
                  </div>
                ))}
              </div>

              <p className="flex items-center gap-1.5 text-[11px] text-slate-400">
                <Info className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                <span>
                  Reminder: Educational local check only — never guarantees that a live site is safe.
                </span>
              </p>
            </div>
          )}
        </section>

        {/* Tool 2: Suspicious Message Analyzer */}
        <section className="cyber-card rounded-2xl p-6 space-y-5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-400/35 bg-purple-500/10 text-purple-300">
              <MessageSquareWarning className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-white">
                Suspicious Message Analyzer
              </h2>
              <p className="text-xs text-slate-400">
                Detects phishing urgency, OTP prompts, Digital Arrest threats & APK lures
              </p>
            </div>
          </div>

          {/* Quick Samples */}
          <div className="space-y-1.5">
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
              Load Sample Message:
            </span>
            <div className="flex flex-wrap gap-2">
              {SAMPLE_MESSAGES.map((s) => (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => {
                    setMsgInput(s.value);
                    setMsgError(null);
                  }}
                  className="rounded-lg border border-slate-700 bg-slate-900/90 px-2.5 py-1 text-xs text-purple-200 hover:border-purple-400/50 cursor-pointer"
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleAnalyzeMessage} className="space-y-3">
            <label htmlFor="msg-analyzer-input" className="block text-xs font-semibold text-slate-300">
              Paste suspicious SMS, Email, or WhatsApp message:
            </label>
            <textarea
              id="msg-analyzer-input"
              rows={4}
              value={msgInput}
              onChange={(e) => setMsgInput(e.target.value)}
              placeholder="Paste the message text here to scan for scam patterns..."
              className="w-full rounded-xl border border-slate-700 bg-[#050914] px-4 py-3 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:border-purple-400 focus:outline-none"
            />
            <div className="flex items-center justify-between gap-3">
              {msgError ? (
                <p className="text-xs text-rose-300" role="alert">
                  {msgError}
                </p>
              ) : (
                <span className="text-[11px] text-slate-500">Analyzed offline in browser</span>
              )}
              <button
                type="submit"
                className="rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white hover:opacity-95 transition-opacity cursor-pointer shrink-0"
              >
                Analyze Message
              </button>
            </div>
          </form>

          {msgResult && (
            <div className="rounded-xl border border-slate-800 bg-[#050914] p-4 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${riskBadgeClass(
                    msgResult.riskLevel
                  )}`}
                >
                  <ShieldAlert className="h-3.5 w-3.5" />
                  <span>{msgResult.summary}</span>
                </span>
                <span className="font-mono text-xs text-slate-400">
                  Risk Score: {msgResult.score}/100
                </span>
              </div>

              {msgResult.detectedThreats.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {msgResult.detectedThreats.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-rose-500/35 bg-rose-500/10 px-2.5 py-0.5 font-mono text-[11px] text-rose-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {msgResult.findings.length > 0 ? (
                <div className="space-y-2">
                  {msgResult.findings.map((f) => (
                    <div
                      key={f.category}
                      className={`rounded-lg border p-3 text-xs space-y-1 ${
                        f.severity === "danger"
                          ? "border-rose-500/35 bg-rose-500/10 text-rose-100"
                          : "border-amber-500/35 bg-amber-500/10 text-amber-100"
                      }`}
                    >
                      <div className="font-semibold">{f.category}</div>
                      <p className="text-slate-200">{f.detail}</p>
                      <p className="font-mono text-[11px] text-cyan-300">
                        Matched patterns: {f.matchedTerms.join(", ")}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 p-3 text-xs text-cyan-100">
                  No common scam keywords matched, though unfamiliar requests should still be verified independently.
                </div>
              )}

              <div className="rounded-lg border border-slate-800 bg-[#080e20] p-3 text-xs text-slate-200">
                <strong className="text-cyan-300">Recommendation: </strong>
                {msgResult.recommendation}
              </div>
            </div>
          )}
        </section>
      </div>

      {/* Tool 3: Cyber Safety Checklist */}
      <section className="cyber-card rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-cyan-300">
              Daily Cyber Hygiene
            </span>
            <h2 className="font-display text-2xl font-bold text-white mt-1">
              Personal Cyber Safety Checklist
            </h2>
            <p className="text-sm text-slate-300 mt-1">
              Track essential security habits across accounts, UPI/OTP safety, mobile apps, and scam defense.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="rounded-xl border border-cyan-400/30 bg-[#070d1f] px-4 py-2 font-mono text-sm font-bold text-cyan-300">
              {checklistDone.length} / {CYBER_SAFETY_CHECKLIST_ITEMS.length}
            </span>
            <button
              type="button"
              onClick={resetChecklist}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-cyan-400/50 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {CYBER_SAFETY_CHECKLIST_ITEMS.map((item) => {
            const checked = checklistDone.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleChecklist(item.id)}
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
                  <span className="font-mono text-[10px] uppercase tracking-wider text-cyan-300 block mb-0.5">
                    {item.category}
                  </span>
                  <span className={`text-sm ${checked ? "text-emerald-100" : "text-slate-200"}`}>
                    {item.label}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
