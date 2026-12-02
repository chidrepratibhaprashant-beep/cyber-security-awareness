export interface TeamMember {
  name: string;
  role: string;
  rollNo: string;
}

export interface ProjectTeamConfig {
  department: string;
  institution: string;
  academicYear: string;
  guideName: string;
  guideDesignation: string;
  members: TeamMember[];
}

export interface LocalFeedbackEntry {
  id: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  submittedAt: string;
}

export interface AwarenessProgress {
  phishingQuizScore: number | null;
  phishingQuizTotal: number;
  mainQuizBestScore: number | null;
  mainQuizTotal: number;
  appChecklistDone: string[];
  cyberChecklistDone: string[];
  digitalArrestSimDone: boolean;
}

const PROGRESS_KEY = "csap_awareness_progress_v1";
const TEAM_KEY = "csap_project_team_v1";
const FEEDBACK_KEY = "csap_local_feedback_v1";

export const DEFAULT_PROGRESS: AwarenessProgress = {
  phishingQuizScore: null,
  phishingQuizTotal: 6,
  mainQuizBestScore: null,
  mainQuizTotal: 12,
  appChecklistDone: [],
  cyberChecklistDone: [],
  digitalArrestSimDone: false
};

export const DEFAULT_TEAM_CONFIG: ProjectTeamConfig = {
  department: "Department of Computer Science & Engineering",
  institution: "[Your Engineering College / University Name]",
  academicYear: "2026 – 2027",
  guideName: "[Prof. / Dr. Project Guide Name]",
  guideDesignation: "Assistant Professor, Dept. of CSE / Cyber Security",
  members: [
    { name: "[Student Member 1 Name]", role: "Frontend & UI/UX Architecture", rollNo: "Roll No: [XXXX01]" },
    { name: "[Student Member 2 Name]", role: "Threat Research & Phishing Module", rollNo: "Roll No: [XXXX02]" },
    { name: "[Student Member 3 Name]", role: "Interactive Analyzers & Quiz Logic", rollNo: "Roll No: [XXXX03]" },
    { name: "[Student Member 4 Name]", role: "Testing, Accessibility & Documentation", rollNo: "Roll No: [XXXX04]" }
  ]
};

export function loadProgress(): AwarenessProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    return { ...DEFAULT_PROGRESS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(update: Partial<AwarenessProgress>): AwarenessProgress {
  const next = { ...loadProgress(), ...update };
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors in private mode
  }
  return next;
}

export function loadTeamConfig(): ProjectTeamConfig {
  try {
    const raw = localStorage.getItem(TEAM_KEY);
    if (!raw) return DEFAULT_TEAM_CONFIG;
    return { ...DEFAULT_TEAM_CONFIG, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_TEAM_CONFIG;
  }
}

export function saveTeamConfig(config: ProjectTeamConfig): void {
  try {
    localStorage.setItem(TEAM_KEY, JSON.stringify(config));
  } catch {
    // Ignore storage quota errors
  }
}

export function resetTeamConfig(): ProjectTeamConfig {
  try {
    localStorage.removeItem(TEAM_KEY);
  } catch {
    // Ignore
  }
  return DEFAULT_TEAM_CONFIG;
}

export function loadLocalFeedback(): LocalFeedbackEntry[] {
  try {
    const raw = localStorage.getItem(FEEDBACK_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function appendLocalFeedback(entry: LocalFeedbackEntry): LocalFeedbackEntry[] {
  const current = loadLocalFeedback();
  const next = [entry, ...current].slice(0, 10);
  try {
    localStorage.setItem(FEEDBACK_KEY, JSON.stringify(next));
  } catch {
    // Ignore
  }
  return next;
}
