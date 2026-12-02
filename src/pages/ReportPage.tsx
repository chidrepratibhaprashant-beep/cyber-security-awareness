import { ShieldAlert, PhoneCall, ExternalLink, FileCheck2 } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { ReportCybercrimeSection } from "../components/ReportCybercrimeSection";

const EVIDENCE_CHECKLIST = [
  "Bank / UPI Transaction ID (UTR number), date, time, and exact amount debited.",
  "Screenshot of SMS, email, WhatsApp chat, or fake legal notice received.",
  "Scammer's phone number, WhatsApp profile, UPI ID, or bank account number.",
  "Exact phishing URL or name/screenshot of any malicious .apk file sent to you."
];

export function ReportPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        badge="Emergency Response • India"
        title="How to Report Cybercrime & Financial Fraud"
        subtitle="If you or someone you know has clicked a phishing link, faced a Digital Arrest extortion call, installed a malicious app, or lost money in an online scam, act immediately using India's official cybercrime reporting channels."
        accent="rose"
        rightSlot={
          <div className="rounded-xl border border-rose-400/40 bg-rose-500/15 px-5 py-3 text-center">
            <PhoneCall className="h-6 w-6 text-rose-300 mx-auto mb-1" />
            <span className="block font-display text-2xl font-extrabold text-white">1930</span>
            <span className="block text-[10px] font-mono text-rose-200">24x7 HELPLINE</span>
          </div>
        }
      />

      <ReportCybercrimeSection />

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="cyber-card rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2 text-cyan-300">
            <FileCheck2 className="h-5 w-5" />
            <h2 className="font-display text-xl font-bold text-white">
              Evidence to Keep Ready Before Filing
            </h2>
          </div>
          <ul className="space-y-2.5 text-sm text-slate-300">
            {EVIDENCE_CHECKLIST.map((item) => (
              <li
                key={item}
                className="rounded-xl border border-slate-800 bg-[#060b19] p-3.5 text-xs sm:text-sm flex items-start gap-2.5"
              >
                <span className="mt-1 h-2 w-2 rounded-full bg-cyan-400 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="cyber-card rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2 text-rose-300">
            <ShieldAlert className="h-5 w-5" />
            <h2 className="font-display text-xl font-bold text-white">
              Official Links & Quick Actions
            </h2>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            Always use official Government of India cybercrime portals. Never pay any third-party
            “recovery agent” or social media account claiming they can recover stolen money for a fee.
          </p>
          <div className="space-y-3 pt-1">
            <a
              href="https://cybercrime.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-cyan-400/40 bg-cyan-500/10 p-4 text-sm font-semibold text-cyan-200 hover:bg-cyan-500/20 transition-colors"
            >
              <div>
                <span className="block text-white">National Cyber Crime Reporting Portal</span>
                <span className="font-mono text-xs text-cyan-300">https://cybercrime.gov.in</span>
              </div>
              <ExternalLink className="h-5 w-5 shrink-0" />
            </a>

            <div className="rounded-xl border border-rose-500/35 bg-rose-500/10 p-4">
              <div className="text-sm font-semibold text-white">
                Financial Cyber Fraud Helpline: <span className="text-rose-300 font-mono">1930</span>
              </div>
              <p className="text-xs text-slate-300 mt-1">
                Call 1930 immediately if money was debited via UPI, Debit/Credit Card, or NetBanking.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
