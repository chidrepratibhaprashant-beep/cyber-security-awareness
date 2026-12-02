export interface ImpersonatedAgency {
  name: string;
  pretext: string;
  propUsed: string;
}

export interface ScamTactic {
  title: string;
  description: string;
  redFlag: string;
}

export interface SimulationStep {
  id: number;
  stageTitle: string;
  callerLabel: string;
  scammerDialogue: string;
  visualNotice: string;
  warningSigns: string[];
  options: {
    id: string;
    label: string;
    isSafe: boolean;
    feedback: string;
  }[];
}

export const IMPERSONATED_AGENCIES: ImpersonatedAgency[] = [
  {
    name: "Police / Cyber Crime Cell",
    pretext: "Claims your Aadhaar or mobile number is linked to an FIR, money laundering, or illegal parcel.",
    propUsed: "Video call in fake police uniform with a printed police station banner in the background."
  },
  {
    name: "CBI / Enforcement Directorate (ED)",
    pretext: "Threatens immediate non-bailable warrant unless you cooperate via Skype/WhatsApp video.",
    propUsed: "Forged PDF 'Supreme Court' or 'CBI Arrest Warrant' bearing fake stamps and your name."
  },
  {
    name: "Customs / Narcotics Bureau (NCB)",
    pretext: "Says a courier parcel in your name containing drugs, fake passports, or contraband was seized.",
    propUsed: "Scripted call transfer from fake 'FedEx/DHL' agent directly to a fake 'Customs Officer'."
  },
  {
    name: "TRAI / RBI Officials",
    pretext: "Claims your SIM will be disconnected in 2 hours or your bank accounts are frozen for fraud.",
    propUsed: "Automated IVR voice recording ('Press 9 to speak to officer') to sound official."
  }
];

export const DIGITAL_ARREST_TACTICS: ScamTactic[] = [
  {
    title: "Fake Legal Notices & Warrants",
    description:
      "Scammers send fabricated FIRs, RBI freeze letters, or court summons over WhatsApp/Telegram with official-looking emblems to look authoritative.",
    redFlag: "Indian police and courts NEVER serve arrest warrants via WhatsApp or ask you to appear on a video call."
  },
  {
    title: "Video-Call Intimidation & Isolation",
    description:
      "Victims are ordered to keep their camera on continuously ('digital arrest'), stay alone in a room, and not inform family or friends under 'secrecy laws'.",
    redFlag: "Isolation is a psychological control tactic so nobody around you can warn you it is a scam."
  },
  {
    title: "Demand for 'Verification' Money",
    description:
      "Scammers claim you must transfer funds to an 'RBI/Court Escrow Account' to prove innocence, promising a full refund after verification.",
    redFlag: "No government agency or court ever asks citizens to transfer money for verification or bail via UPI/NEFT/RTGS."
  },
  {
    title: "Fear, Shame & Time Pressure",
    description:
      "Loud shouting, background walkie-talkie sounds, and threats of media exposure or immediate local police raid force rushed compliance.",
    redFlag: "Real law enforcement follows due legal process in person — never extortionate panic over a phone call."
  }
];

export const DIGITAL_ARREST_SIMULATION: SimulationStep[] = [
  {
    id: 1,
    stageTitle: "Stage 1: The Hook Call (Fake Courier / TRAI Alert)",
    callerLabel: "Unknown International / VoIP Number (+882 / +91-79XXX)",
    scammerDialogue:
      "\"Hello, I am calling from Mumbai Customs & Courier Security. A parcel sent from your Aadhaar number to Bangkok containing 400g of MDMA narcotics and 5 fake passports has been seized. Stay on the line while I connect you to Mumbai Cyber Crime Police.\"",
    visualNotice: "Caller demands your Aadhaar number and asks you to switch immediately to a WhatsApp/Skype video call.",
    warningSigns: [
      "Courier companies never directly transfer calls to police stations.",
      "Using an unknown mobile/VoIP number rather than verified official channels.",
      "Immediate accusation of a grave crime to trigger panic."
    ],
    options: [
      {
        id: "1a",
        label: "Share my Aadhaar details and join the video call to 'clear my name'.",
        isSafe: false,
        feedback:
          "Risky choice! Joining their private video call puts you inside their psychological trap and gives them personal ID details to fabricate more convincing fake notices."
      },
      {
        id: "1b",
        label: "Refuse to share personal details, disconnect the call, and block the number.",
        isSafe: true,
        feedback:
          "Correct! Legitimate authorities do not investigate narcotics or customs cases over unsolicited WhatsApp/Skype calls. Disconnecting immediately stops the scam."
      }
    ]
  },
  {
    id: 2,
    stageTitle: "Stage 2: Video-Call Intimidation ('Digital Arrest')",
    callerLabel: "WhatsApp Video: 'Inspector Vikram — CBI Cyber Cell'",
    scammerDialogue:
      "\"You are now under DIGITAL ARREST! Do not cut this video call, do not leave your room, and do not speak to your parents or friends — this is a confidential national security case. Look at the warrant on your screen!\"",
    visualNotice: "Fake PDF attachment: 'CBI_Non_Bailable_Warrant_2026.pdf' with a blurry emblem.",
    warningSigns: [
      "Claims you are under 'Digital Arrest' — which does NOT exist in Indian law.",
      "Forces secrecy and forbids contacting family, friends, or a lawyer.",
      "Uses a WhatsApp video call with a staged background."
    ],
    options: [
      {
        id: "2a",
        label: "Stay on the video call silently out of fear of police coming to my hostel/home.",
        isSafe: false,
        feedback:
          "Dangerous trap! Staying isolated on the call allows scammers to escalate pressure until they coerce you into transferring money."
      },
      {
        id: "2b",
        label: "Recognize that 'Digital Arrest' is fake, hang up immediately, and tell a trusted family member.",
        isSafe: true,
        feedback:
          "Spot on! There is NO legal concept called 'Digital Arrest' in India. Breaking isolation and hanging up defeats their primary weapon."
      }
    ]
  },
  {
    id: 3,
    stageTitle: "Stage 3: The Financial Extortion Demand",
    callerLabel: "Fake Senior Officer on Video Call",
    scammerDialogue:
      "\"To avoid immediate arrest tonight, transfer ₹75,000 to the 'RBI Secret Verification Account' shown on screen. Once our financial audit finishes in 30 minutes, the entire amount will be refunded automatically. Read out the OTP you just received.\"",
    visualNotice: "Bank UPI/IMPS details for a random personal/mule account labeled 'GOVT_AUDIT_FUND'.",
    warningSigns: [
      "Asking for money or OTPs to 'prove innocence' or 'avoid arrest'.",
      "Bank account belongs to an unrelated private entity, not the Government of India.",
      "Promise of 'automatic refund after verification'."
    ],
    options: [
      {
        id: "3a",
        label: "Transfer the money temporarily since they promised it will be refunded in 30 minutes.",
        isSafe: false,
        feedback:
          "Never do this! Scammers immediately siphon transferred funds across multiple mule accounts. Money sent for 'verification' is never refunded."
      },
      {
        id: "3b",
        label: "Refuse to transfer money or share OTPs, save screenshots/caller numbers, and report on 1930 & cybercrime.gov.in.",
        isSafe: true,
        feedback:
          "Excellent! Never pay or share OTPs. Preserving evidence (call logs, screenshots, account numbers) and reporting on 1930 / cybercrime.gov.in protects you and helps police block scam networks."
      }
    ]
  }
];
