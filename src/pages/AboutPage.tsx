import { useState } from "react";
import {
  GraduationCap,
  Target,
  Layers,
  TrendingUp,
  Users,
  Edit3,
  Save,
  RotateCcw,
  CheckCircle2
} from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import {
  loadTeamConfig,
  saveTeamConfig,
  resetTeamConfig,
  type ProjectTeamConfig
} from "../utils/storage";

const KEY_FEATURES = [
  "Interactive threat education modules for Phishing, Digital Arrest Scams, and Malicious Applications.",
  "Local pattern-based Suspicious URL Awareness Checker & Message Risk Analyzer (privacy-preserving, zero live fetching).",
  "Simulated Digital Arrest call walkthrough and Phishing Identification mini-quiz with instant explanations.",
  "12-question comprehensive Cyber Awareness Quiz with live scoring, progress tracking, and encouraging feedback.",
  "Dedicated India Cybercrime Reporting Guide highlighting Helpline 1930 and https://cybercrime.gov.in."
];

export function AboutPage() {
  const [team, setTeam] = useState<ProjectTeamConfig>(() => loadTeamConfig());
  const [editing, setEditing] = useState(false);
  const [savedBanner, setSavedBanner] = useState(false);

  const handleSave = () => {
    saveTeamConfig(team);
    setEditing(false);
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 3000);
  };

  const handleReset = () => {
    const defaults = resetTeamConfig();
    setTeam(defaults);
    setEditing(false);
  };

  const updateMember = (index: number, field: "name" | "role" | "rollNo", value: string) => {
    setTeam((prev) => ({
      ...prev,
      members: prev.members.map((m, idx) => (idx === index ? { ...m, [field]: value } : m))
    }));
  };

  return (
    <div className="space-y-8">
      <PageHeader
        badge="Academic Engineering Project"
        title="About the Cyber Security Awareness Platform"
        subtitle="Developed as an educational cybersecurity awareness project for engineering students to bridge the gap between technical security concepts and everyday public safety against online scams."
        accent="blue"
        rightSlot={
          <div className="rounded-xl border border-sky-400/35 bg-sky-500/10 px-4 py-3 text-center">
            <GraduationCap className="h-7 w-7 text-sky-300 mx-auto mb-1" />
            <span className="block text-xs font-mono text-sky-200">{team.academicYear}</span>
          </div>
        }
      />

      {/* Purpose & Importance */}
      <section className="cyber-card rounded-2xl p-6 sm:p-8 space-y-3">
        <h2 className="font-display text-2xl font-bold text-white">
          Purpose & Importance of This Project
        </h2>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          With the rapid growth of digital payments, online education, and smartphone usage in India,
          cybercriminals increasingly target students, parents, and senior citizens through social
          engineering rather than complex technical exploits. Phishing links, fake “Digital Arrest”
          video calls, and malicious <code className="text-cyan-300">.apk</code> apps exploit fear,
          urgency, and lack of awareness.
        </p>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          This platform is developed as an educational cybersecurity awareness project for engineering
          students to demonstrate how interactive simulations, safe client-side pattern analyzers, and
          gamified quizzes can empower everyday users to verify before trusting.
        </p>
      </section>

      {/* Project Objective, Key Features, Expected Impact */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="cyber-card rounded-2xl p-6 space-y-3">
          <div className="flex items-center gap-2 text-cyan-300">
            <Target className="h-5 w-5" />
            <h3 className="font-display text-lg font-bold text-white">Project Objective</h3>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            To design and deploy an accessible, responsive educational web platform that teaches
            students and the general public how to understand, identify, and protect themselves from
            phishing attacks, digital arrest scams, and malicious mobile applications.
          </p>
        </div>

        <div className="cyber-card rounded-2xl p-6 space-y-3">
          <div className="flex items-center gap-2 text-purple-300">
            <Layers className="h-5 w-5" />
            <h3 className="font-display text-lg font-bold text-white">Key Features</h3>
          </div>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
            {KEY_FEATURES.map((feat) => (
              <li key={feat} className="flex items-start gap-2">
                <span className="text-purple-400 font-bold">•</span>
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="cyber-card rounded-2xl p-6 space-y-3">
          <div className="flex items-center gap-2 text-emerald-300">
            <TrendingUp className="h-5 w-5" />
            <h3 className="font-display text-lg font-bold text-white">Expected Impact</h3>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            Empowers campus communities and families to recognize scam red flags early, avoid unsafe
            APK installations and OTP theft, confidently reject fake “Digital Arrest” intimidation,
            and report incidents rapidly via <strong>1930</strong> and{" "}
            <strong>cybercrime.gov.in</strong>.
          </p>
        </div>
      </section>

      {/* Editable Team Member Names & Guide Details */}
      <section className="cyber-card rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div className="flex items-center gap-2.5">
            <Users className="h-6 w-6 text-cyan-300" />
            <div>
              <h2 className="font-display text-2xl font-bold text-white">
                Project Team & Faculty Guide Details
              </h2>
              <p className="text-xs text-slate-400">
                Editable academic placeholders (customized values save locally in your browser for live demo)
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {editing ? (
              <>
                <button
                  type="button"
                  onClick={handleSave}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400 cursor-pointer"
                >
                  <Save className="h-3.5 w-3.5" />
                  <span>Save Details</span>
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-cyan-400/50 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setEditing(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/40 bg-cyan-500/10 px-4 py-2 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/20 cursor-pointer"
              >
                <Edit3 className="h-3.5 w-3.5" />
                <span>Edit Placeholders</span>
              </button>
            )}
          </div>
        </div>

        {savedBanner && (
          <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-200 flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            <span>Project team and guide details saved locally in browser storage!</span>
          </div>
        )}

        {/* Institution & Guide Card */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-slate-800 bg-[#060b19] p-4 space-y-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-cyan-300">
              Department & Institution
            </span>
            {editing ? (
              <div className="space-y-2">
                <input
                  type="text"
                  value={team.department}
                  onChange={(e) => setTeam({ ...team, department: e.target.value })}
                  className="w-full rounded-lg border border-slate-700 bg-[#040711] px-3 py-1.5 text-sm text-white"
                />
                <input
                  type="text"
                  value={team.institution}
                  onChange={(e) => setTeam({ ...team, institution: e.target.value })}
                  className="w-full rounded-lg border border-slate-700 bg-[#040711] px-3 py-1.5 text-sm text-white"
                />
                <input
                  type="text"
                  value={team.academicYear}
                  onChange={(e) => setTeam({ ...team, academicYear: e.target.value })}
                  className="w-full rounded-lg border border-slate-700 bg-[#040711] px-3 py-1.5 text-xs font-mono text-cyan-200"
                />
              </div>
            ) : (
              <>
                <div className="font-display text-base font-bold text-white">{team.department}</div>
                <div className="text-sm text-slate-300">{team.institution}</div>
                <div className="font-mono text-xs text-slate-400">Academic Year: {team.academicYear}</div>
              </>
            )}
          </div>

          <div className="rounded-xl border border-purple-500/30 bg-purple-500/5 p-4 space-y-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-purple-300">
              Project Guide / Mentor
            </span>
            {editing ? (
              <div className="space-y-2">
                <input
                  type="text"
                  value={team.guideName}
                  onChange={(e) => setTeam({ ...team, guideName: e.target.value })}
                  className="w-full rounded-lg border border-slate-700 bg-[#040711] px-3 py-1.5 text-sm text-white"
                />
                <input
                  type="text"
                  value={team.guideDesignation}
                  onChange={(e) => setTeam({ ...team, guideDesignation: e.target.value })}
                  className="w-full rounded-lg border border-slate-700 bg-[#040711] px-3 py-1.5 text-xs text-slate-300"
                />
              </div>
            ) : (
              <>
                <div className="font-display text-base font-bold text-white">{team.guideName}</div>
                <div className="text-sm text-slate-300">{team.guideDesignation}</div>
              </>
            )}
          </div>
        </div>

        {/* Team Members Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {team.members.map((member, idx) => (
            <div
              key={`member-${idx}`}
              className="rounded-xl border border-slate-800 bg-[#060b19] p-4 space-y-2"
            >
              <span className="font-mono text-[10px] uppercase tracking-wider text-cyan-400">
                Team Member 0{idx + 1}
              </span>
              {editing ? (
                <div className="space-y-2">
                  <input
                    type="text"
                    value={member.name}
                    onChange={(e) => updateMember(idx, "name", e.target.value)}
                    aria-label={`Member ${idx + 1} Name`}
                    className="w-full rounded-lg border border-slate-700 bg-[#040711] px-2.5 py-1.5 text-xs text-white"
                  />
                  <input
                    type="text"
                    value={member.rollNo}
                    onChange={(e) => updateMember(idx, "rollNo", e.target.value)}
                    aria-label={`Member ${idx + 1} Roll Number`}
                    className="w-full rounded-lg border border-slate-700 bg-[#040711] px-2.5 py-1.5 text-xs font-mono text-cyan-200"
                  />
                  <input
                    type="text"
                    value={member.role}
                    onChange={(e) => updateMember(idx, "role", e.target.value)}
                    aria-label={`Member ${idx + 1} Role`}
                    className="w-full rounded-lg border border-slate-700 bg-[#040711] px-2.5 py-1.5 text-xs text-slate-300"
                  />
                </div>
              ) : (
                <>
                  <div className="font-display text-base font-bold text-white">{member.name}</div>
                  <div className="font-mono text-xs text-cyan-300">{member.rollNo}</div>
                  <div className="text-xs text-slate-400">{member.role}</div>
                </>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
