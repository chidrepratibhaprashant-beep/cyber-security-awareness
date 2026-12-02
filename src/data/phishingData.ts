export interface PhishingExample {
  id: string;
  channel: "Email" | "SMS" | "WhatsApp" | "Fake Website";
  sender: string;
  subjectOrHeader: string;
  body: string;
  fakeUrl: string;
  redFlags: string[];
  safeAction: string;
}

export interface PhishingQuizItem {
  id: string;
  channel: "Email" | "SMS" | "WhatsApp" | "Web Prompt";
  sender: string;
  subject?: string;
  message: string;
  verdict: "suspicious" | "legitimate";
  explanation: string;
  keyClue: string;
}

export const PHISHING_EXAMPLES: PhishingExample[] = [
  {
    id: "phish-bank-kyc",
    channel: "SMS",
    sender: "VM-SBIUPD (Unverified Bulk Header)",
    subjectOrHeader: "URGENT: Bank Account Suspension Notice",
    body: "Dear Customer, Your YONO/NetBanking KYC has expired today. Your account will be BLOCKED within 2 hours. Update PAN immediately at http://sbi-kyc-verify-now.xyz/login to avoid permanent freeze.",
    fakeUrl: "http://sbi-kyc-verify-now.xyz/login",
    redFlags: [
      "Artificial 2-hour urgency and threat of account freeze to trigger panic.",
      "Uses unencrypted HTTP and a lookalike '.xyz' domain instead of official bank domain (sbi.co.in).",
      "Banks never send clickable KYC update links via random SMS."
    ],
    safeAction: "Delete the SMS, never click the link, and verify your KYC status directly inside the official banking app or branch."
  },
  {
    id: "phish-scholarship-email",
    channel: "Email",
    sender: "scholarship-cell@edu-portal-verify.top",
    subjectOrHeader: "Final Reminder: Confirm Student Bank Details for ₹25,000 Grant",
    body: "Congratulations! You are shortlisted for the National Engineering Merit Scholarship 2026. Download the attached Verification_Form.html and enter your NetBanking credentials + OTP within 24 hours to receive direct transfer.",
    fakeUrl: "https://edu-portal-verify.top/scholarship-claim",
    redFlags: [
      "Mismatched sender domain ('edu-portal-verify.top') instead of an official '.gov.in' or university domain.",
      "Suspicious HTML attachment used to harvest credentials offline.",
      "Requests banking credentials and OTP to 'receive' money — OTPs are never required to receive funds."
    ],
    safeAction: "Do not open attachments or share bank passwords/OTPs. Verify scholarships only via official university noticeboards or scholarships.gov.in."
  },
  {
    id: "phish-upi-cashback",
    channel: "WhatsApp",
    sender: "+91 98XXX-XX412 (Unknown Number)",
    subjectOrHeader: "Congratulations! ₹4,999 UPI Festive Reward Unlocked",
    body: "You won ₹4,999 cashback on your recent UPI transaction! Click the link below and enter your 6-digit UPI PIN to claim instant credit into your bank account before midnight.",
    fakeUrl: "http://192.168.45.19/upi-reward-claim",
    redFlags: [
      "Asking for a UPI PIN to RECEIVE money — a UPI PIN is ONLY needed to SEND/DEBIT money.",
      "Link points to a raw IP address instead of an official payment app domain.",
      "Sent from a personal unknown WhatsApp number."
    ],
    safeAction: "Block and report the sender on WhatsApp. Never enter your UPI PIN to accept a payment or reward."
  },
  {
    id: "phish-courier-site",
    channel: "Fake Website",
    sender: "SMS -> Clone Tracking Portal",
    subjectOrHeader: "Package Delivery Failed — Address Re-verification Fee ₹12",
    body: "Your parcel could not be delivered due to incomplete address. Pay a nominal ₹12 redelivery fee using your Debit/Credit Card & CVV on our express portal so the courier can dispatch today.",
    fakeUrl: "https://india-post-track-express.com-verify.info/pay",
    redFlags: [
      "Deceptive subdomain chaining ('india-post-track-express.com-verify.info') where the real domain is 'com-verify.info'.",
      "Small fee lure (₹12) designed to steal full card number, expiry, CVV, and trigger high-value unauthorized debits."
    ],
    safeAction: "Check tracking numbers only by typing the official courier website manually or via the app where you placed the order."
  }
];

export const PHISHING_WARNING_SIGNS = [
  {
    title: "Lookalike & Fake URLs",
    description: "Misspelled brand names (e.g., paytm-secure-kyc.xyz, amaz0n-support.com), raw IP links, HTTP instead of HTTPS, or misleading subdomains."
  },
  {
    title: "Artificial Urgency & Fear",
    description: "Messages claiming 'Account blocked in 2 hours', 'Legal action tonight', or 'Last chance to claim prize' to rush you past critical thinking."
  },
  {
    title: "Suspicious Attachments",
    description: "Unexpected .apk, .exe, .zip, .html, or macro-enabled documents disguised as invoices, challans, resumes, or e-tickets."
  },
  {
    title: "Requests for OTP, PIN or Passwords",
    description: "No legitimate bank, courier, university, or government office will ever ask for your password, CVV, UPI PIN, or OTP via link, email, or call."
  }
];

export const PHISHING_QUIZ_ITEMS: PhishingQuizItem[] = [
  {
    id: "pq-1",
    channel: "SMS",
    sender: "AX-HDFCBK",
    message:
      "Alert: Your HDFC Debit Card is temporarily blocked due to suspicious activity. Click http://hdfc-card-unblock.xyz/verify and enter your PIN & OTP immediately.",
    verdict: "suspicious",
    keyClue: "Fake .xyz domain + asking for PIN & OTP via link",
    explanation:
      "Suspicious! Even though the sender header mimics a bank, the URL uses an unofficial '.xyz' domain with plain HTTP and asks for your PIN and OTP. Always check official bank apps directly."
  },
  {
    id: "pq-2",
    channel: "SMS",
    sender: "VM-SBIINB",
    message:
      "Dear Customer, INR 1,250.00 debited from A/c XX4821 on 01-Dec-26 via UPI Ref 4331982012. If not done by you, call 1800-11-2211 or visit your nearest branch.",
    verdict: "legitimate",
    keyClue: "No clickable phishing link, no request for OTP/PIN, official helpline",
    explanation:
      "Legitimate pattern! Standard transaction alerts state the amount, masked account, reference ID, and do NOT contain suspicious links or ask you to enter passwords/OTPs."
  },
  {
    id: "pq-3",
    channel: "Email",
    sender: "it-helpdesk@college-admin-support.top",
    subject: "Mandatory Student Email Password Reset Within 3 Hours",
    message:
      "Your campus Wi-Fi & email account will be deactivated today. Log in at https://campus-mail-login.top/reset with your current password to keep your account active.",
    verdict: "suspicious",
    keyClue: "Unofficial '.top' domain + 3-hour deactivation threat",
    explanation:
      "Suspicious! Attackers frequently target college students with fake IT helpdesk emails. The sender domain is '.top' instead of your institution's official '.edu' or '.ac.in' domain."
  },
  {
    id: "pq-4",
    channel: "WhatsApp",
    sender: "+91 70XXX-XX891",
    message:
      "Sir I am sending ₹5,000 advance for the used laptop you listed. Scan this QR code and enter your UPI PIN to receive the amount in your account.",
    verdict: "suspicious",
    keyClue: "Asking to scan QR / enter UPI PIN to RECEIVE money",
    explanation:
      "Suspicious! Classic OLX/marketplace QR scam. Scanning a QR code and entering a UPI PIN ALWAYS sends money out of your account — you never need a PIN to receive money."
  },
  {
    id: "pq-5",
    channel: "Email",
    sender: "no-reply@accounts.google.com",
    subject: "Security alert: New sign-in on Windows",
    message:
      "We noticed a new sign-in to your Google Account on a Windows device. If this was you, you don't need to do anything. If not, check your activity directly at myaccount.google.com.",
    verdict: "legitimate",
    keyClue: "Official verified domain + no credential prompt + standard advisory",
    explanation:
      "Legitimate pattern! Genuine security alerts come from the official domain (accounts.google.com), don't threaten immediate deletion unless you click a shady link, and never ask for your password in email."
  },
  {
    id: "pq-6",
    channel: "SMS",
    sender: "+91 84XXX-XX102",
    message:
      "M-Parivahan Traffic E-Challan Pending: Vehicle fined ₹2,000. Download eChallan_Receipt_892.apk to view violation photo and pay fine online.",
    verdict: "suspicious",
    keyClue: "Personal mobile number sending an '.apk' installer file",
    explanation:
      "Suspicious! Government traffic challans are never sent as '.apk' Android installation files over SMS or WhatsApp. Installing that APK grants malware access to your SMS/OTPs."
  }
];
