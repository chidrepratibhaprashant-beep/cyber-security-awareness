export interface MaliciousAppCategory {
  title: string;
  subtitle: string;
  description: string;
  exampleName: string;
}

export interface DangerousPermission {
  permission: string;
  legitimateUse: string;
  maliciousAbuse: string;
  riskLevel: "Critical" | "High" | "Moderate";
}

export interface AppChecklistItem {
  id: string;
  label: string;
  detail: string;
}

export const MALICIOUS_APP_CATEGORIES: MaliciousAppCategory[] = [
  {
    title: "Fake APK Files (.apk)",
    subtitle: "Sideloaded Traps via WhatsApp & SMS",
    description:
      "Cybercriminals distribute malicious Android Package (.apk) files disguised as traffic challans, wedding cards, electricity bills, or bank KYC updates outside official app stores.",
    exampleName: "e.g., RTO_Challan_2026.apk, Wedding_Invite.apk"
  },
  {
    title: "Spyware & Stalkerware",
    subtitle: "Silent Surveillance & Data Theft",
    description:
      "Hidden apps that secretly record calls, track GPS location, access the camera/microphone, and upload private photos, chats, and contacts to an attacker's server.",
    exampleName: "e.g., Hidden 'System Update Service' clones"
  },
  {
    title: "Banking Trojans & OTP Stealers",
    subtitle: "Financial Hijacking",
    description:
      "Malicious apps that request SMS and Accessibility permissions to read banking OTPs, draw fake login overlays over real UPI apps, and initiate unauthorized transfers.",
    exampleName: "e.g., Fake loan apps, cracked 'Pro' payment apps"
  },
  {
    title: "Modded / Cracked Apps",
    subtitle: "Free Premium Bait",
    description:
      "Unofficial 'mod APK' versions of games, OTT platforms, or paid tools downloaded from random websites often come bundled with hidden trojans and adware.",
    exampleName: "e.g., StreamFlix_Premium_Unlocked_v4.apk"
  }
];

export const SUSPICIOUS_BEHAVIORS = [
  "App asks for SMS, Contacts, Call Logs, or Accessibility permissions despite being a simple utility (like a flashlight, calculator, or wallpaper app).",
  "Sudden battery drain, phone overheating, or unusual mobile data spikes even when the screen is off.",
  "App icon disappears from the home screen after installation or renames itself to 'System Service'.",
  "Unknown pop-up ads appear outside the app, or OTP messages vanish/get forwarded automatically.",
  "App forces you to enable 'Install Unknown Apps' or 'Device Administrator' privileges."
];

export const DANGEROUS_PERMISSIONS: DangerousPermission[] = [
  {
    permission: "READ_SMS / RECEIVE_SMS",
    legitimateUse: "Messaging apps or official UPI verification (one-time).",
    maliciousAbuse: "Silently reads banking OTPs and forwards them to attackers to drain accounts.",
    riskLevel: "Critical"
  },
  {
    permission: "Accessibility Service",
    legitimateUse: "Screen readers and assistive tools for users with disabilities.",
    maliciousAbuse: "Reads everything on your screen, captures PINs/passwords, and clicks 'Confirm' automatically.",
    riskLevel: "Critical"
  },
  {
    permission: "Device Admin / Overlay",
    legitimateUse: "Enterprise device management or picture-in-picture tools.",
    maliciousAbuse: "Prevents uninstallation and draws fake login screens over genuine banking apps.",
    riskLevel: "High"
  },
  {
    permission: "Camera, Mic & Background Location",
    legitimateUse: "Video calling, maps, and camera apps when actively in use.",
    maliciousAbuse: "Covertly records surroundings and tracks daily movements 24/7.",
    riskLevel: "High"
  }
];

export const APP_SAFETY_TIPS = [
  {
    title: "Use Official App Stores Only",
    detail: "Download apps strictly from Google Play Store or Apple App Store — never from links sent on WhatsApp, Telegram, or SMS."
  },
  {
    title: "Verify Developer & Reviews",
    detail: "Check the exact developer name (e.g., 'State Bank of India' vs 'SBI Care Tech'), download count, and critical 1-star reviews."
  },
  {
    title: "Audit App Permissions",
    detail: "Deny SMS, Contacts, Location, or Accessibility access if the app's core function does not genuinely need it."
  },
  {
    title: "Never Install Unknown .APK Files",
    detail: "Keep 'Install Unknown Apps' disabled in Android settings and enable Google Play Protect for automatic malware scanning."
  }
];

export const APP_SAFETY_CHECKLIST: AppChecklistItem[] = [
  {
    id: "app-chk-1",
    label: "Downloaded from Google Play Store / Apple App Store (not an APK link)",
    detail: "Avoid sideloading .apk files shared on WhatsApp, Telegram, SMS, or third-party websites."
  },
  {
    id: "app-chk-2",
    label: "Verified official developer name, website, and authentic reviews",
    detail: "Confirm spelling and publisher history so you don't install a clone app."
  },
  {
    id: "app-chk-3",
    label: "Checked that requested permissions match the app's actual purpose",
    detail: "A PDF viewer, torch, or game should never need SMS, Call Logs, or Accessibility access."
  },
  {
    id: "app-chk-4",
    label: "Disabled 'Install Unknown Apps' in device settings",
    detail: "Prevents accidental installation of malicious sideloaded packages."
  },
  {
    id: "app-chk-5",
    label: "Google Play Protect / OS security scanning is turned ON",
    detail: "Provides an extra layer of protection against known malicious apps."
  },
  {
    id: "app-chk-6",
    label: "Reviewed existing apps and removed unused or suspicious ones",
    detail: "Regularly audit Settings -> Apps for unfamiliar names or excessive battery/data usage."
  }
];
