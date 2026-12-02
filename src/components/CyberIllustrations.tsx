export function HeroCyberIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-md select-none" aria-hidden="true">
      <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-cyan-500/20 via-blue-600/15 to-purple-600/25 blur-3xl animate-pulse-slow" />
      <svg
        viewBox="0 0 420 360"
        className="relative w-full h-auto drop-shadow-[0_0_25px_rgba(34,211,238,0.22)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer radar rings */}
        <circle cx="210" cy="180" r="145" stroke="url(#ringGrad)" strokeWidth="1.2" strokeDasharray="6 6" />
        <circle cx="210" cy="180" r="112" stroke="rgba(56, 189, 248, 0.25)" strokeWidth="1" />
        <circle cx="210" cy="180" r="78" stroke="rgba(168, 85, 247, 0.3)" strokeWidth="1" strokeDasharray="3 5" />

        {/* Radar sweep wedge */}
        <path
          d="M210 180 L325 95 A145 145 0 0 1 354 195 Z"
          fill="url(#sweepGrad)"
          opacity="0.35"
        />

        {/* Connection nodes */}
        <line x1="88" y1="88" x2="168" y2="145" stroke="#22d3ee" strokeWidth="1.2" strokeDasharray="4 4" opacity="0.7" />
        <line x1="335" y1="92" x2="255" y2="145" stroke="#a855f7" strokeWidth="1.2" strokeDasharray="4 4" opacity="0.7" />
        <line x1="92" y1="276" x2="165" y2="225" stroke="#38bdf8" strokeWidth="1.2" strokeDasharray="4 4" opacity="0.7" />
        <line x1="330" y1="276" x2="256" y2="225" stroke="#22d3ee" strokeWidth="1.2" strokeDasharray="4 4" opacity="0.7" />

        {/* Threat pillar nodes */}
        <g>
          <rect x="40" y="64" width="84" height="34" rx="8" fill="#0b132b" stroke="#22d3ee" strokeWidth="1.3" />
          <text x="82" y="85" textAnchor="middle" fill="#67e8f9" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">
            PHISHING
          </text>
        </g>
        <g>
          <rect x="292" y="64" width="96" height="34" rx="8" fill="#0b132b" stroke="#a855f7" strokeWidth="1.3" />
          <text x="340" y="85" textAnchor="middle" fill="#d8b4fe" fontSize="10.5" fontWeight="600" fontFamily="Inter, sans-serif">
            FAKE ARREST
          </text>
        </g>
        <g>
          <rect x="38" y="262" width="94" height="34" rx="8" fill="#0b132b" stroke="#38bdf8" strokeWidth="1.3" />
          <text x="85" y="283" textAnchor="middle" fill="#7dd3fc" fontSize="10.5" fontWeight="600" fontFamily="Inter, sans-serif">
            MALICIOUS APK
          </text>
        </g>
        <g>
          <rect x="292" y="262" width="92" height="34" rx="8" fill="#0b132b" stroke="#10b981" strokeWidth="1.3" />
          <text x="338" y="283" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">
            1930 HELPLINE
          </text>
        </g>

        {/* Central Cyber Shield */}
        <path
          d="M210 98 L268 122 V174 C268 214 243 246 210 260 C177 246 152 214 152 174 V122 L210 98 Z"
          fill="url(#shieldBody)"
          stroke="url(#shieldStroke)"
          strokeWidth="2.5"
        />
        <path
          d="M210 112 L254 131 V173 C254 205 234 231 210 243 C186 231 166 205 166 173 V131 L210 112 Z"
          fill="#070d1f"
          stroke="rgba(34, 211, 238, 0.35)"
          strokeWidth="1"
        />

        {/* Lock / Check inside Shield */}
        <rect x="193" y="169" width="34" height="27" rx="6" fill="#0f172a" stroke="#22d3ee" strokeWidth="2" />
        <path d="M200 169 V159 C200 153 204.5 149 210 149 C215.5 149 220 153 220 159 V169" stroke="#a855f7" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="210" cy="182" r="3" fill="#22d3ee" />
        <path d="M210 185 V190" stroke="#22d3ee" strokeWidth="2" strokeLinecap="round" />

        {/* Status badge */}
        <rect x="148" y="294" width="124" height="24" rx="12" fill="#0b132b" stroke="rgba(34,211,238,0.4)" />
        <circle cx="164" cy="306" r="4" fill="#22d3ee" />
        <text x="218" y="310" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontWeight="600" fontFamily="JetBrains Mono, monospace">
          SHIELD ACTIVE
        </text>

        <defs>
          <linearGradient id="ringGrad" x1="65" y1="35" x2="355" y2="325" gradientUnits="userSpaceOnUse">
            <stop stopColor="#22d3ee" stopOpacity="0.6" />
            <stop offset="1" stopColor="#a855f7" stopOpacity="0.6" />
          </linearGradient>
          <linearGradient id="sweepGrad" x1="210" y1="180" x2="354" y2="150" gradientUnits="userSpaceOnUse">
            <stop stopColor="#22d3ee" stopOpacity="0.5" />
            <stop offset="1" stopColor="#a855f7" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="shieldBody" x1="152" y1="98" x2="268" y2="260" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0f214d" />
            <stop offset="1" stopColor="#1b113a" />
          </linearGradient>
          <linearGradient id="shieldStroke" x1="152" y1="98" x2="268" y2="260" gradientUnits="userSpaceOnUse">
            <stop stopColor="#22d3ee" />
            <stop offset="0.5" stopColor="#38bdf8" />
            <stop offset="1" stopColor="#a855f7" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

export function ModuleIllustration({ variant }: { variant: "phishing" | "arrest" | "apps" }) {
  if (variant === "phishing") {
    return (
      <svg viewBox="0 0 220 140" className="w-full max-w-[200px] h-auto" fill="none" aria-hidden="true">
        <rect x="20" y="34" width="136" height="84" rx="10" fill="#0b132b" stroke="#38bdf8" strokeWidth="1.6" />
        <path d="M22 40 L88 84 L154 40" stroke="#22d3ee" strokeWidth="1.6" />
        <rect x="34" y="90" width="64" height="8" rx="4" fill="#1e293b" />
        <path d="M168 18 V76 C168 90 156 96 146 90 C138 85 140 74 146 72" stroke="#f43f5e" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="168" cy="18" r="5" fill="#f43f5e" />
        <rect x="118" y="88" width="84" height="28" rx="7" fill="#3f1123" stroke="#fb7185" strokeWidth="1.2" />
        <text x="160" y="106" textAnchor="middle" fill="#fecdd3" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          FAKE LINK!
        </text>
      </svg>
    );
  }

  if (variant === "arrest") {
    return (
      <svg viewBox="0 0 220 140" className="w-full max-w-[200px] h-auto" fill="none" aria-hidden="true">
        <rect x="32" y="18" width="106" height="104" rx="12" fill="#0b132b" stroke="#a855f7" strokeWidth="1.6" />
        <circle cx="85" cy="54" r="18" fill="#1e1b4b" stroke="#c084fc" strokeWidth="1.5" />
        <path d="M59 96 C59 80 111 80 111 96" stroke="#c084fc" strokeWidth="2" strokeLinecap="round" />
        <rect x="44" y="26" width="38" height="14" rx="4" fill="#4c1d95" />
        <text x="63" y="36" textAnchor="middle" fill="#e9d5ff" fontSize="7.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          FAKE ID
        </text>
        <circle cx="164" cy="70" r="32" fill="#2a0a18" stroke="#f43f5e" strokeWidth="2" />
        <path d="M150 56 L178 84 M178 56 L150 84" stroke="#fb7185" strokeWidth="3.2" strokeLinecap="round" />
        <text x="164" y="116" textAnchor="middle" fill="#fda4af" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          NOT LEGAL
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 220 140" className="w-full max-w-[200px] h-auto" fill="none" aria-hidden="true">
      <rect x="64" y="14" width="76" height="114" rx="12" fill="#0b132b" stroke="#22d3ee" strokeWidth="1.6" />
      <rect x="74" y="28" width="56" height="82" rx="6" fill="#060a18" stroke="#1e293b" />
      <rect x="82" y="42" width="40" height="26" rx="5" fill="#3f1123" stroke="#f43f5e" strokeWidth="1.2" />
      <text x="102" y="59" textAnchor="middle" fill="#fda4af" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
        .APK
      </text>
      <rect x="82" y="76" width="40" height="7" rx="3.5" fill="#334155" />
      <rect x="82" y="88" width="28" height="7" rx="3.5" fill="#334155" />
      <circle cx="164" cy="54" r="24" fill="#082f49" stroke="#22d3ee" strokeWidth="1.8" />
      <path d="M154 54 L161 61 L175 47" stroke="#34d399" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <text x="164" y="92" textAnchor="middle" fill="#67e8f9" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono, monospace">
        SCAN APPS
      </text>
    </svg>
  );
}
