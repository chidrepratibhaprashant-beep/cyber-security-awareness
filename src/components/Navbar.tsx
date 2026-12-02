import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, ShieldCheck, PhoneCall } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", to: "/" },
  { label: "Phishing Awareness", to: "/phishing" },
  { label: "Digital Arrest", to: "/digital-arrest" },
  { label: "Malicious Apps", to: "/malicious-apps" },
  { label: "Cyber Tools", to: "/cyber-tools" },
  { label: "Quiz", to: "/quiz" },
  { label: "Safety Tips", to: "/safety-tips" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" }
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-cyan-500/20 bg-[#040711]/90 backdrop-blur-xl">
      {/* Top status bar */}
      <div className="border-b border-slate-800/80 bg-[#060b19] px-4 py-1.5 text-xs text-slate-300">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-mono text-[11px] text-cyan-300">
              CYBER AWARENESS CONSOLE
            </span>
            <span className="hidden sm:inline text-slate-400">
              • Think Before You Click. Stay Alert. Stay Secure.
            </span>
          </div>
          <Link
            to="/report"
            className="inline-flex items-center gap-1.5 font-medium text-rose-300 hover:text-rose-200 transition-colors"
          >
            <PhoneCall className="h-3.5 w-3.5" />
            <span>Report Cybercrime: Helpline 1930</span>
          </Link>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3" aria-label="Main Navigation">
        <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 via-blue-600/20 to-purple-600/30 border border-cyan-400/40 group-hover:border-cyan-300 transition-colors">
            <ShieldCheck className="h-5 w-5 text-cyan-300" />
          </div>
          <div className="leading-tight">
            <span className="block font-display text-sm font-bold tracking-tight text-white">
              CyberShield<span className="text-cyan-400">.Edu</span>
            </span>
            <span className="block text-[10px] font-mono uppercase tracking-wider text-slate-400">
              Awareness Platform
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden xl:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `px-2.5 py-2 rounded-lg text-[13px] font-medium transition-all whitespace-nowrap ${
                  isActive
                    ? "bg-cyan-500/15 text-cyan-300 border border-cyan-400/30 shadow-[0_0_12px_rgba(34,211,238,0.15)]"
                    : "text-slate-300 hover:text-white hover:bg-slate-800/60 border border-transparent"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        {/* Tablet/Compact Nav CTA + Mobile Toggle */}
        <div className="flex items-center gap-2">
          <Link
            to="/report"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-200 hover:bg-rose-500/20 transition-colors"
          >
            <PhoneCall className="h-3.5 w-3.5 text-rose-400" />
            <span>1930 SOS</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden inline-flex items-center justify-center rounded-lg border border-slate-700 bg-slate-900/80 p-2 text-slate-200 hover:border-cyan-400/50 hover:text-cyan-300"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-slate-800 bg-[#060b19]/98 px-4 py-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-cyan-500/15 text-cyan-300 border border-cyan-400/30"
                      : "text-slate-300 hover:bg-slate-800/70 hover:text-white"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/report"
              onClick={() => setMobileOpen(false)}
              className="sm:col-span-2 mt-1 flex items-center justify-center gap-2 rounded-lg border border-rose-500/40 bg-rose-500/15 px-3 py-2.5 text-sm font-semibold text-rose-200"
            >
              <PhoneCall className="h-4 w-4 text-rose-400" />
              <span>Report Cybercrime (Helpline 1930)</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
