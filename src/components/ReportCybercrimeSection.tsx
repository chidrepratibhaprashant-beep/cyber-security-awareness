import { PhoneCall, ExternalLink, FileText, Clock, Landmark, ShieldAlert } from "lucide-react";

const REPORTING_STEPS = [
  {
    step: "01",
    icon: PhoneCall,
    title: "Call 1930 Immediately (Golden Hour)",
    detail:
      "For unauthorized UPI, card, or netbanking transactions, dial the National Cyber Crime Helpline 1930 right away so banks can freeze the receiving mule accounts."
  },
  {
    step: "02",
    icon: FileText,
    title: "Preserve Digital Evidence",
    detail:
      "Take screenshots of suspicious SMS/WhatsApp chats, fake arrest PDFs, caller phone numbers, phishing URLs, and transaction UTR / reference IDs. Do not delete chat logs."
  },
  {
    step: "03",
    icon: ExternalLink,
    title: "File Complaint on cybercrime.gov.in",
    detail:
      "Visit https://cybercrime.gov.in, choose 'Report Other Cyber Crime' or 'Financial Fraud', upload screenshots and transaction details, and save your acknowledgement number."
  },
  {
    step: "04",
    icon: Landmark,
    title: "Notify Your Bank & Secure Accounts",
    detail:
      "Block compromised debit/credit cards, freeze affected netbanking/UPI if needed, change passwords, and uninstall any suspicious .apk apps."
  }
];

export function ReportCybercrimeSection({ compact = false }: { compact?: boolean }) {
  return (
    <section
      id="report-cybercrime"
      className="rounded-2xl border border-rose-500/35 bg-gradient-to-br from-[#160b1c] via-[#0d1124] to-[#070d1f] p-6 sm:p-8 shadow-[0_12px_40px_-15px_rgba(244,63,94,0.28)]"
    >
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 border-b border-rose-500/20 pb-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-rose-400/40 bg-rose-500/15 px-3 py-1 text-xs font-mono uppercase tracking-wider text-rose-200">
            <ShieldAlert className="h-3.5 w-3.5" />
            <span>Official Cybercrime Reporting — India</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
            Victim of a Scam or Suspicious Transaction? Act Fast.
          </h2>
          <p className="text-sm sm:text-base text-slate-300">
            Reporting within the first few minutes (<strong className="text-rose-200">Golden Hour</strong>) significantly improves the chance of putting fraudulent funds on hold.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
          <div className="rounded-xl border border-rose-400/40 bg-rose-500/15 px-5 py-3.5 text-center">
            <span className="block text-[11px] font-mono uppercase tracking-wider text-rose-200">
              National Helpline
            </span>
            <span className="font-display text-3xl font-extrabold tracking-tight text-white">
              1930
            </span>
          </div>
          <a
            href="https://cybercrime.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 hover:from-cyan-400 hover:to-blue-500 transition-all"
          >
            <span>https://cybercrime.gov.in</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div className={`mt-6 grid grid-cols-1 gap-4 ${compact ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-4"}`}>
        {REPORTING_STEPS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.step}
              className="rounded-xl border border-slate-800 bg-[#080e20]/90 p-4 hover:border-rose-400/40 transition-colors"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-rose-500/15 border border-rose-400/30 text-rose-300">
                  <Icon className="h-4 w-4" />
                </div>
                <span className="font-mono text-xs font-bold text-slate-500">STEP {item.step}</span>
              </div>
              <h3 className="font-display text-sm font-semibold text-white mb-1.5">{item.title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{item.detail}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-5 flex items-center gap-2 text-xs text-slate-400">
        <Clock className="h-4 w-4 text-cyan-400 shrink-0" />
        <span>
          Keep handy: Transaction UTR/Reference number, date & time, bank account/UPI ID involved, caller phone number, and screenshots.
        </span>
      </div>
    </section>
  );
}
