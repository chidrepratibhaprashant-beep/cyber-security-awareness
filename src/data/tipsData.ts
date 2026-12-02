export interface SafetyTip {
  id: string;
  category:
    | "Strong Passwords"
    | "Two-Factor Auth"
    | "OTP Safety"
    | "Software Updates"
    | "Safe Browsing"
    | "Privacy Protection";
  title: string;
  summary: string;
  actionableSteps: string[];
}

export const DAILY_SAFETY_TIPS: SafetyTip[] = [
  {
    id: "tip-passwords",
    category: "Strong Passwords",
    title: "Use Unique 12+ Character Passphrases",
    summary:
      "Reusing one password across college portals, email, and banking means a single breach compromises everything.",
    actionableSteps: [
      "Create unique passwords for every account (minimum 12–16 characters).",
      "Use a reputable password manager instead of storing passwords in plain notes.",
      "Avoid birthdays, phone numbers, or predictable patterns like 'Admin@123'."
    ]
  },
  {
    id: "tip-2fa",
    category: "Two-Factor Auth",
    title: "Enable Two-Factor Authentication (2FA)",
    summary:
      "2FA stops 99% of automated account takeovers even when a password is leaked or phished.",
    actionableSteps: [
      "Turn on 2FA for Email, WhatsApp, Instagram, GitHub, and Banking.",
      "Prefer an Authenticator App (e.g., Google/Microsoft Authenticator) over SMS where supported.",
      "Enable WhatsApp Two-Step Verification PIN so scammers cannot hijack your number."
    ]
  },
  {
    id: "tip-otp",
    category: "OTP Safety",
    title: "Guard Your OTPs & UPI PIN Like Cash",
    summary:
      "No bank employee, courier agent, police officer, or buyer ever needs your OTP or UPI PIN.",
    actionableSteps: [
      "Never share an OTP over phone call, screen-share, or chat — even if the caller sounds polite or official.",
      "Remember: You NEVER enter a UPI PIN to receive money or cashback.",
      "Read the full SMS text of every OTP to see the transaction amount and merchant name."
    ]
  },
  {
    id: "tip-updates",
    category: "Software Updates",
    title: "Keep OS, Browsers & Apps Updated",
    summary:
      "Security patches fix critical vulnerabilities that spyware and malicious apps actively exploit.",
    actionableSteps: [
      "Enable automatic security updates on Android, iOS, Windows, and macOS.",
      "Update your web browser regularly to receive anti-phishing protections.",
      "Uninstall obsolete apps that no longer receive developer security updates."
    ]
  },
  {
    id: "tip-browsing",
    category: "Safe Browsing",
    title: "Verify Domains & Avoid Public Wi-Fi Banking",
    summary:
      "Fake lookalike domains and unsecured public networks are top entry points for credential theft.",
    actionableSteps: [
      "Bookmark official banking, college, and government websites instead of clicking sponsored search ads.",
      "Always inspect the exact root domain before entering credentials.",
      "Avoid banking or entering sensitive passwords on open public Wi-Fi without a trusted VPN or mobile data."
    ]
  },
  {
    id: "tip-privacy",
    category: "Privacy Protection",
    title: "Lock Down Permissions & Personal Data",
    summary:
      "Oversharing personal details online helps scammers craft hyper-targeted phishing and digital arrest pretexts.",
    actionableSteps: [
      "Audit app permissions monthly and revoke unnecessary Camera, Mic, Location, and SMS access.",
      "Set social media profiles to private and hide personal phone numbers/DOB.",
      "Enable SIM lock / eSIM protection and Aadhaar biometric lock via official mAadhaar/UIDAI portal."
    ]
  }
];
