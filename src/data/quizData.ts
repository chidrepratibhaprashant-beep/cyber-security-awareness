export interface QuizQuestion {
  id: number;
  category: "Phishing" | "Digital Arrest" | "Malicious Apps" | "Cyber Safety";
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const CYBER_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    category: "Phishing",
    question:
      "You receive an SMS saying: 'Your bank KYC expires in 2 hours. Click http://sbi-kyc-update.xyz to avoid account freeze.' What should you do?",
    options: [
      "Click the link immediately and update your PAN details",
      "Ignore and delete the SMS, then check KYC status inside the official bank app or branch",
      "Reply 'STOP' with your account number to verify",
      "Forward the link to friends to check if it opens"
    ],
    correctIndex: 1,
    explanation:
      "Artificial urgency ('expires in 2 hours') combined with an unofficial '.xyz' HTTP link is a classic phishing trap. Always verify directly through official bank channels."
  },
  {
    id: 2,
    category: "Digital Arrest",
    question:
      "A caller in a police uniform on WhatsApp video claims your Aadhaar was used in a drug parcel and says you are under 'Digital Arrest'. What is true under Indian law?",
    options: [
      "You must stay on the video call for 24 hours until cleared",
      "You must transfer a refundable security deposit to avoid jail",
      "There is NO legal procedure called 'Digital Arrest' in India — it is a scam",
      "Police only conduct digital arrests for college students"
    ],
    correctIndex: 2,
    explanation:
      "There is NO legal concept called 'Digital Arrest' in India. Police, CBI, Customs, or courts never arrest citizens or demand money over WhatsApp/Skype video calls."
  },
  {
    id: 3,
    category: "Malicious Apps",
    question:
      "Someone sends a file named 'Traffic_E_Challan_Photo.apk' on WhatsApp claiming you have a pending fine. What is the safest action?",
    options: [
      "Install the APK briefly just to view the photo",
      "Enable 'Install Unknown Apps' so it opens faster",
      "Do NOT download or install the APK; delete the message and verify challans only on official parivahan.gov.in",
      "Grant SMS permission so it can auto-verify your vehicle"
    ],
    correctIndex: 2,
    explanation:
      "Fake challan or wedding invite '.apk' files are a widespread malware tactic in India used to steal banking OTPs and take remote control of phones."
  },
  {
    id: 4,
    category: "Phishing",
    question:
      "A buyer on an online marketplace sends you a QR code and asks you to enter your UPI PIN to RECEIVE ₹3,000 advance payment. How does UPI actually work?",
    options: [
      "You must enter your UPI PIN whenever receiving large payments",
      "UPI PIN is ONLY required to SEND money — entering it on a request deducts money from your account",
      "Scanning QR codes is safe as long as the amount is small",
      "You should share your OTP instead of your UPI PIN"
    ],
    correctIndex: 1,
    explanation:
      "You NEVER need to enter a UPI PIN or scan a QR code to receive money. Entering a UPI PIN always authorizes a debit from your bank account."
  },
  {
    id: 5,
    category: "Malicious Apps",
    question:
      "A newly downloaded 'PDF Reader' app asks for Accessibility Service, Read SMS, and Call Log permissions. What does this indicate?",
    options: [
      "Standard permissions every PDF reader needs",
      "A strong indicator of spyware or a banking trojan requesting excessive dangerous permissions",
      "Extra security protection for your PDF files",
      "Faster PDF rendering performance"
    ],
    correctIndex: 1,
    explanation:
      "A simple PDF reader has no legitimate reason to read SMS OTPs, access call logs, or control screen accessibility. Immediately deny and uninstall such apps."
  },
  {
    id: 6,
    category: "Digital Arrest",
    question:
      "During a fake 'CBI/Customs' scam call, why do scammers strongly order victims NOT to hang up or talk to family members?",
    options: [
      "To save mobile network bandwidth",
      "To enforce strict Indian courtroom secrecy rules",
      "To isolate the victim psychologically so nobody warns them it is a scam before they transfer money",
      "Because video calls automatically record legal evidence"
    ],
    correctIndex: 2,
    explanation:
      "Isolation is a core social-engineering tactic. Once a victim speaks to a family member, friend, or real police officer, the scam immediately falls apart."
  },
  {
    id: 7,
    category: "Cyber Safety",
    question:
      "Which official helpline number and portal should citizens in India use immediately to report cybercrime or financial fraud?",
    options: [
      "Helpline 100 and any social media DM",
      "Helpline 1930 and https://cybercrime.gov.in",
      "Helpline 1999 and WhatsApp support",
      "Only wait 7 days and visit a cyber cafe"
    ],
    correctIndex: 1,
    explanation:
      "Dial 1930 immediately (especially within the first 'Golden Hour' of financial fraud) and file a complaint at the official National Cyber Crime Reporting Portal: https://cybercrime.gov.in."
  },
  {
    id: 8,
    category: "Phishing",
    question:
      "Look closely at the URL: 'https://hdfcbank.com-login-verify.info/auth'. Which domain actually owns this website?",
    options: [
      "hdfcbank.com",
      "com-login-verify.info",
      "auth.hdfcbank.com",
      "Government of India"
    ],
    correctIndex: 1,
    explanation:
      "In a URL, the actual registered domain sits right before the first single slash ('/'). Here, 'hdfcbank' is just a deceptive subdomain of 'com-login-verify.info'!"
  },
  {
    id: 9,
    category: "Malicious Apps",
    question:
      "Which practice best protects your smartphone from malicious applications?",
    options: [
      "Downloading 'Cracked Pro APKs' from Telegram channels to save money",
      "Using the same simple PIN for all apps",
      "Installing apps only from official stores, verifying developer details, and keeping Google Play Protect enabled",
      "Giving 'Allow All' permissions quickly during setup"
    ],
    correctIndex: 2,
    explanation:
      "Official app stores, developer verification, strict permission hygiene, and Play Protect drastically reduce the risk of spyware and banking trojans."
  },
  {
    id: 10,
    category: "Cyber Safety",
    question:
      "What makes Two-Factor Authentication (2FA) essential even if you have a strong password?",
    options: [
      "It automatically backs up your photos",
      "It adds a second verification step so leaked or guessed passwords alone cannot unlock your account",
      "It makes websites load twice as fast",
      "It allows you to share passwords safely with friends"
    ],
    correctIndex: 1,
    explanation:
      "Even if your password is exposed in a data breach or phishing attempt, 2FA (especially via authenticator apps or hardware keys) blocks unauthorized logins."
  },
  {
    id: 11,
    category: "Digital Arrest",
    question:
      "Scammers send a PDF titled 'Supreme_Court_RBI_Freeze_Notice.pdf' on WhatsApp demanding ₹50,000 for 'account verification'. What is the right response?",
    options: [
      "Transfer ₹50,000 quickly so the freeze is lifted",
      "Share your netbanking password so they can verify it themselves",
      "Do not pay, do not share banking/OTP details, save screenshots as evidence, and report on 1930",
      "Negotiate to pay ₹25,000 instead"
    ],
    correctIndex: 2,
    explanation:
      "Forged PDFs with government logos are trivial for scammers to create. Never pay or negotiate — preserve screenshots and report to 1930 and cybercrime.gov.in."
  },
  {
    id: 12,
    category: "Phishing",
    question:
      "What is the safest way to verify an email claiming 'Your college portal or shopping account has a billing issue'?",
    options: [
      "Click the 'Verify Account Now' button inside the email",
      "Open a fresh browser tab and manually type or use your saved bookmark for the official website",
      "Reply to the email with your student ID and password",
      "Download the attached ZIP invoice to check details"
    ],
    correctIndex: 1,
    explanation:
      "Never trust links inside unexpected urgent emails. Always navigate independently via an official bookmark or manually typed domain."
  }
];
