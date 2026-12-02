export type RiskLevel = "high" | "moderate" | "low";

export interface UrlFinding {
  label: string;
  severity: "danger" | "warning" | "info";
  detail: string;
}

export interface UrlAnalysisResult {
  normalizedUrl: string;
  hostname: string;
  protocol: string;
  riskLevel: RiskLevel;
  score: number;
  summary: string;
  findings: UrlFinding[];
}

export interface MessageFinding {
  category: string;
  severity: "danger" | "warning";
  detail: string;
  matchedTerms: string[];
}

export interface MessageAnalysisResult {
  riskLevel: RiskLevel;
  score: number;
  summary: string;
  detectedThreats: string[];
  findings: MessageFinding[];
  recommendation: string;
}

const SUSPICIOUS_TLDS = [
  ".xyz",
  ".top",
  ".tk",
  ".ml",
  ".ga",
  ".cf",
  ".gq",
  ".info",
  ".click",
  ".link",
  ".zip",
  ".mov",
  ".work",
  ".buzz",
  ".support"
];

const URL_SHORTENERS = [
  "bit.ly",
  "tinyurl.com",
  "t.co",
  "rb.gy",
  "cutt.ly",
  "is.gd",
  "ow.ly",
  "shorturl.at"
];

const IMPERSONATED_BRAND_TOKENS = [
  "sbi",
  "hdfc",
  "icici",
  "axis",
  "paytm",
  "phonepe",
  "gpay",
  "upi",
  "amazon",
  "flipkart",
  "parivahan",
  "aadhaar",
  "uidai",
  "epfo",
  "incometax",
  "irctc",
  "indiapost",
  "netflix",
  "whatsapp",
  "google",
  "microsoft"
];

const OFFICIAL_DOMAIN_WHITELIST = new Set([
  "sbi.co.in",
  "onlinesbi.sbi",
  "hdfcbank.com",
  "icicibank.com",
  "axisbank.com",
  "paytm.com",
  "phonepe.com",
  "amazon.in",
  "amazon.com",
  "flipkart.com",
  "parivahan.gov.in",
  "uidai.gov.in",
  "cybercrime.gov.in",
  "scholarships.gov.in",
  "google.com",
  "accounts.google.com",
  "microsoft.com",
  "irctc.co.in"
]);

/**
 * Performs safe, strictly local static pattern analysis on a URL string.
 * Never makes network requests, never opens URLs, and never guarantees safety.
 */
export function analyzeUrlPattern(rawInput: string): UrlAnalysisResult | { error: string } {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return { error: "Please enter a URL to analyze (for example: http://sbi-kyc-update.xyz)." };
  }

  if (/\s/.test(trimmed)) {
    return { error: "URLs cannot contain spaces. Please enter a single valid web address." };
  }

  const hasExplicitProtocol = /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(trimmed);
  const candidate = hasExplicitProtocol ? trimmed : `http://${trimmed}`;

  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    return { error: "Invalid URL format. Check the spelling and try again." };
  }

  if (!["http:", "https:"].includes(parsed.protocol)) {
    return {
      error: `Unsupported or potentially unsafe scheme '${parsed.protocol}'. Only http:// or https:// links can be inspected.`
    };
  }

  const hostname = parsed.hostname.toLowerCase();
  if (!hostname || !hostname.includes(".")) {
    return { error: "Please include a full domain name (e.g., example.com)." };
  }

  const findings: UrlFinding[] = [];
  let riskPoints = 0;

  // 1. Unencrypted HTTP check
  if (hasExplicitProtocol && parsed.protocol === "http:") {
    riskPoints += 25;
    findings.push({
      label: "Unencrypted HTTP Connection",
      severity: "danger",
      detail: "Uses 'http://' instead of 'https://'. Login details or personal data entered here are not encrypted."
    });
  } else if (!hasExplicitProtocol) {
    riskPoints += 10;
    findings.push({
      label: "No Protocol Specified",
      severity: "warning",
      detail: "Input omitted https:// — always verify the padlock and exact domain in a browser."
    });
  }

  // 2. Raw IP address check
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(hostname) || hostname.includes(":")) {
    riskPoints += 40;
    findings.push({
      label: "Raw IP Address Used as Domain",
      severity: "danger",
      detail: "Legitimate banks, colleges, and government portals use official domain names rather than raw IP addresses."
    });
  }

  // 3. @ symbol trick
  if (trimmed.includes("@")) {
    riskPoints += 35;
    findings.push({
      label: "Deceptive '@' Symbol in URL",
      severity: "danger",
      detail: "Browsers ignore everything before '@' in a URL authority, masking the true destination host."
    });
  }

  // 4. Punycode / IDN homograph indicator
  if (hostname.includes("xn--")) {
    riskPoints += 35;
    findings.push({
      label: "Punycode (xn--) Homograph Pattern",
      severity: "danger",
      detail: "Punycode can disguise lookalike non-ASCII characters to mimic trusted brand names."
    });
  }

  // 5. Suspicious TLD
  const matchedTld = SUSPICIOUS_TLDS.find((tld) => hostname.endsWith(tld));
  if (matchedTld) {
    riskPoints += 25;
    findings.push({
      label: `High-Abuse Top-Level Domain (${matchedTld})`,
      severity: "warning",
      detail: `Domains ending in '${matchedTld}' are frequently abused in disposable phishing campaigns.`
    });
  }

  // 6. URL Shortener
  if (URL_SHORTENERS.some((shortener) => hostname === shortener || hostname.endsWith(`.${shortener}`))) {
    riskPoints += 20;
    findings.push({
      label: "Shortened Link Hides True Destination",
      severity: "warning",
      detail: "URL shorteners mask where the link actually goes, making them common in SMS phishing."
    });
  }

  // 7. Excessive subdomains or hyphens
  const domainParts = hostname.split(".");
  if (domainParts.length >= 4) {
    riskPoints += 20;
    findings.push({
      label: "Excessive Subdomains",
      severity: "warning",
      detail: `Contains ${domainParts.length} domain segments. Attackers chain subdomains (like bank.com.verify.info) to deceive users.`
    });
  }

  const hyphenCount = (hostname.match(/-/g) || []).length;
  if (hyphenCount >= 2) {
    riskPoints += 15;
    findings.push({
      label: "Multiple Hyphens in Domain",
      severity: "warning",
      detail: "Domains with multiple hyphens (e.g., sbi-kyc-verify-now) are commonly generated for phishing."
    });
  }

  // 8. Brand impersonation outside known official root domains
  const isOfficial = Array.from(OFFICIAL_DOMAIN_WHITELIST).some(
    (official) => hostname === official || hostname.endsWith(`.${official}`)
  );
  const matchedBrand = IMPERSONATED_BRAND_TOKENS.find((brand) => hostname.includes(brand));
  if (matchedBrand && !isOfficial) {
    riskPoints += 35;
    findings.push({
      label: `Possible Brand Impersonation ('${matchedBrand}')`,
      severity: "danger",
      detail: `Contains '${matchedBrand}' inside an unrecognized domain (${hostname}) rather than the brand's official website.`
    });
  }

  // 9. Suspicious path / APK download / credential lure keywords
  const fullLower = `${parsed.pathname}${parsed.search}`.toLowerCase();
  if (fullLower.endsWith(".apk") || fullLower.includes(".apk?")) {
    riskPoints += 40;
    findings.push({
      label: "Direct Android .APK Download Link",
      severity: "danger",
      detail: "Downloading .apk files from web links instead of official app stores is a major malicious app vector."
    });
  }

  const lureTokens = ["kyc", "verify", "login", "signin", "otp", "refund", "reward", "unblock", "challan", "update-pan"];
  const foundLureTokens = lureTokens.filter((tok) => fullLower.includes(tok) || hostname.includes(tok));
  if (foundLureTokens.length > 0 && !isOfficial) {
    riskPoints += 15;
    findings.push({
      label: "Sensitive Action Keywords in URL",
      severity: "warning",
      detail: `Contains lure keywords (${foundLureTokens.join(", ")}) commonly used in credential-harvesting pages.`
    });
  }

  // 10. Digit substitution lookalikes (e.g. amaz0n, paypa1, g00gle)
  if (/[a-z][01][a-z]/i.test(hostname)) {
    riskPoints += 25;
    findings.push({
      label: "Possible Typosquatting (Number-for-Letter Swap)",
      severity: "danger",
      detail: "Replacing letters like 'o' with '0' or 'l' with '1' is a classic lookalike domain trick."
    });
  }

  const clampedScore = Math.min(100, riskPoints);

  if (findings.length === 0) {
    findings.push({
      label: "Standard HTTPS Structure Observed",
      severity: "info",
      detail:
        "No obvious phishing patterns (like IP hosts, .apk links, or deceptive subdomains) matched local rules. Still verify the sender and domain independently."
    });
  }

  let riskLevel: RiskLevel = "low";
  let summary = "Low Pattern Suspicion — Still Verify Before Trusting (Cannot Guarantee Safety)";

  if (clampedScore >= 50) {
    riskLevel = "high";
    summary = "High Phishing / Scam Indicators Detected — Do Not Open or Enter Data";
  } else if (clampedScore >= 20) {
    riskLevel = "moderate";
    summary = "Suspicious Warning Signs Detected — Treat With Caution";
  }

  return {
    normalizedUrl: parsed.toString(),
    hostname,
    protocol: parsed.protocol.replace(":", "").toUpperCase(),
    riskLevel,
    score: clampedScore,
    summary,
    findings
  };
}

/**
 * Performs strictly local keyword and pattern-based risk analysis on a pasted message.
 */
export function analyzeMessagePattern(rawText: string): MessageAnalysisResult | { error: string } {
  const text = rawText.trim();
  if (text.length < 10) {
    return { error: "Please paste a longer message (at least 10 characters) for pattern analysis." };
  }

  const lower = text.toLowerCase();
  const findings: MessageFinding[] = [];
  const detectedThreats = new Set<string>();
  let score = 0;

  const checkGroup = (
    patterns: string[],
    category: string,
    threatTag: string,
    points: number,
    severity: "danger" | "warning",
    detail: string
  ) => {
    const matched = patterns.filter((p) => lower.includes(p));
    if (matched.length > 0) {
      score += points + Math.min(15, (matched.length - 1) * 5);
      detectedThreats.add(threatTag);
      findings.push({
        category,
        severity,
        detail,
        matchedTerms: matched
      });
    }
  };

  checkGroup(
    ["digital arrest", "cbi", "narcotics", "ncb", "customs", "money laundering", "arrest warrant", "supreme court", "video call", "stay on the call", "do not disconnect", "rbi verification", "police station"],
    "Authority Impersonation / Digital Arrest Indicators",
    "Digital Arrest Scam",
    35,
    "danger",
    "Mentions law enforcement, arrest threats, secrecy, or video-call detention — classic Digital Arrest scam tactics."
  );

  checkGroup(
    ["otp", "upi pin", "cvv", "atm pin", "netbanking password", "share pin", "enter pin", "kyc expired", "kyc update", "account blocked", "account suspended", "pan update"],
    "Credential / OTP Harvesting",
    "Phishing / Financial Fraud",
    35,
    "danger",
    "Requests sensitive secrets (OTP, PIN, CVV, password) or threatens immediate KYC/account suspension."
  );

  checkGroup(
    [".apk", "install app", "unknown sources", "wedding invite", "e-challan", "challan", "apk file", "download file", "teamviewer", "anydesk", "screen share"],
    "Malicious App / Remote Access Lure",
    "Malicious Application",
    35,
    "danger",
    "Encourages downloading an '.apk' file or screen-sharing/remote-control app that can steal OTPs and hijack devices."
  );

  checkGroup(
    ["urgent", "immediately", "within 2 hours", "within 24 hours", "last warning", "legal action", "final notice", "expire today", "act now"],
    "Artificial Urgency & Panic Pressure",
    "Social Engineering",
    20,
    "warning",
    "Uses high-pressure deadlines or legal threats to rush you into acting without verifying."
  );

  checkGroup(
    ["congratulations", "won", "lottery", "cashback", "reward", "claim prize", "scan qr", "receive money", "transfer ₹", "transfer rs", "escrow"],
    "Prize / QR / Money Transfer Lure",
    "Payment Scam",
    25,
    "danger",
    "Lures users with unexpected prizes, cashback, or asks to scan a QR/transfer funds for 'verification'."
  );

  // Embedded URL detection
  const urlMatches = text.match(/https?:\/\/[^\s]+|www\.[^\s]+/gi) || [];
  if (urlMatches.length > 0) {
    const suspiciousUrlCount = urlMatches.filter((u) => {
      const res = analyzeUrlPattern(u);
      return !("error" in res) && res.riskLevel !== "low";
    }).length;

    if (suspiciousUrlCount > 0) {
      score += 25;
      detectedThreats.add("Phishing Link");
      findings.push({
        category: "Suspicious Embedded Link(s)",
        severity: "danger",
        detail: "The message contains one or more URLs matching common phishing domain or shortener patterns.",
        matchedTerms: urlMatches.slice(0, 3)
      });
    } else {
      score += 5;
      findings.push({
        category: "Embedded URL Present",
        severity: "warning",
        detail: "Contains a clickable link. Always verify the exact domain independently before signing in.",
        matchedTerms: urlMatches.slice(0, 3)
      });
    }
  }

  const clampedScore = Math.min(100, score);
  let riskLevel: RiskLevel = "low";
  let summary = "Low Suspicion Indicators — Still Verify Independently";
  let recommendation =
    "No major scam phrases were matched, but automated pattern checks cannot guarantee authenticity. Verify via official apps or websites.";

  if (clampedScore >= 50) {
    riskLevel = "high";
    summary = "High Risk Scam / Phishing Pattern Detected";
    recommendation =
      "Do NOT click links, download files, share OTPs/PINs, or transfer money. Block the sender and report suspicious activity on 1930 or cybercrime.gov.in.";
  } else if (clampedScore >= 20) {
    riskLevel = "moderate";
    summary = "Moderate Warning Signs Detected — Proceed With Caution";
    recommendation =
      "Treat this message with skepticism. Contact the claimed organization directly using an official website or customer care number.";
  }

  return {
    riskLevel,
    score: clampedScore,
    summary,
    detectedThreats: Array.from(detectedThreats),
    findings,
    recommendation
  };
}

export interface CyberChecklistItem {
  id: string;
  category: "Accounts" | "Payments & OTP" | "Mobile & Apps" | "Scam Defense";
  label: string;
}

export const CYBER_SAFETY_CHECKLIST_ITEMS: CyberChecklistItem[] = [
  { id: "cs-1", category: "Accounts", label: "Use unique 12+ character passwords for email, banking, and college accounts." },
  { id: "cs-2", category: "Accounts", label: "Enable Two-Factor Authentication (2FA) on email, WhatsApp, and social media." },
  { id: "cs-3", category: "Payments & OTP", label: "Never share OTPs, CVV, NetBanking passwords, or UPI PIN with anyone." },
  { id: "cs-4", category: "Payments & OTP", label: "Remember: Never scan a QR code or enter UPI PIN to RECEIVE money." },
  { id: "cs-5", category: "Mobile & Apps", label: "Install apps only from Google Play Store / Apple App Store — never unknown .apk files." },
  { id: "cs-6", category: "Mobile & Apps", label: "Keep 'Install Unknown Apps' OFF and Google Play Protect ON." },
  { id: "cs-7", category: "Scam Defense", label: "Disconnect immediately if anyone threatens 'Digital Arrest' over phone/video call." },
  { id: "cs-8", category: "Scam Defense", label: "Save India's Cybercrime Helpline 1930 and https://cybercrime.gov.in for emergencies." }
];
