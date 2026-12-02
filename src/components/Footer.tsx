import { Link } from "react-router-dom";
import { ShieldCheck, ExternalLink, PhoneCall } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-cyan-500/20 bg-[#03060e]">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/15 border border-cyan-400/40">
                <ShieldCheck className="h-5 w-5 text-cyan-300" />
              </div>
              <span className="font-display text-base font-bold text-white">
                Cyber Security Awareness Platform
              </span>
            </div>
            <p className="text-sm text-slate-400 max-w-xl leading-relaxed">
              Cyber Security Awareness Platform for Phishing, Digital Arrest Scams, and Malicious Applications.
              Built as an educational platform to help students and the general public identify, prevent, and report modern cyber threats.
            </p>
            <p className="font-mono text-xs text-cyan-300">
              “Think Before You Click. Stay Alert. Stay Secure.”
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-3">Modules</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link to="/phishing" className="hover:text-cyan-300 transition-colors">
                  Phishing Awareness
                </Link>
              </li>
              <li>
                <Link to="/digital-arrest" className="hover:text-cyan-300 transition-colors">
                  Digital Arrest Scams
                </Link>
              </li>
              <li>
                <Link to="/malicious-apps" className="hover:text-cyan-300 transition-colors">
                  Malicious Applications
                </Link>
              </li>
              <li>
                <Link to="/cyber-tools" className="hover:text-cyan-300 transition-colors">
                  Interactive Cyber Tools
                </Link>
              </li>
              <li>
                <Link to="/quiz" className="hover:text-cyan-300 transition-colors">
                  Cyber Awareness Quiz
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-3">Emergency Reporting (India)</h3>
            <div className="space-y-2.5 text-sm">
              <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3">
                <div className="flex items-center gap-2 text-rose-300 font-semibold">
                  <PhoneCall className="h-4 w-4" />
                  <span>Helpline: 1930</span>
                </div>
                <p className="mt-1 text-xs text-slate-300">
                  Call immediately for suspicious financial transactions or cyber fraud.
                </p>
              </div>
              <a
                href="https://cybercrime.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-3 py-2 text-xs font-medium text-cyan-200 hover:bg-cyan-500/20 transition-colors"
              >
                <span>cybercrime.gov.in</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <div className="pt-1 flex gap-3 text-xs text-slate-400">
                <Link to="/report" className="hover:text-cyan-300">
                  Reporting Steps
                </Link>
                <span>•</span>
                <Link to="/about" className="hover:text-cyan-300">
                  About Project
                </Link>
                <span>•</span>
                <Link to="/contact" className="hover:text-cyan-300">
                  Feedback
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800/80 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>
            Educational Engineering Project • Local Pattern-Based Awareness Tools (No External Tracking)
          </span>
          <span>Stay Alert. Verify First. Report on 1930.</span>
        </div>
      </div>
    </footer>
  );
}
