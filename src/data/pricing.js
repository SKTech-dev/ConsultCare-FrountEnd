// Centralized public pricing configuration for ConsultCare.
// Edit the price ranges, tier labels, or descriptions below to update the public pricing page.

export const PRICING_CURRENCY = "LKR";

export const PRICING_CATEGORIES = [
  {
    id: "medical",
    name: "Medical Consultations (Doctors)",
    shortLabel: "Medical",
    subtitle:
      "One-to-one online consultations with verified medical doctors across general practice and clinical specialities.",
    unit: "per consultation",
    summaryRange: "LKR 1,500 – LKR 12,000",
    tiers: [
      {
        code: "Tier 1",
        name: "General Practice (GP)",
        priceRange: "LKR 1,500 – LKR 3,000",
        duration: "15 – 20 mins",
        description:
          "Everyday health concerns, general medical advice, prescription guidance, and follow-ups with verified medical doctors.",
        includes: [
          "Private one-to-one video consultation",
          "Digital prescription & notes where applicable",
          "Upload reports or medication lists before the session",
        ],
      },
      {
        code: "Tier 2",
        name: "Specialist Consultation",
        priceRange: "LKR 3,000 – LKR 6,500",
        duration: "20 – 30 mins",
        description:
          "Specialist medical advice, laboratory or scan report discussions, and ongoing care plans.",
        includes: [
          "Consultation with a verified specialist doctor",
          "Detailed review of lab results and clinical reports",
          "Follow-up guidance and care plan summary",
        ],
      },
      {
        code: "Tier 3",
        name: "Senior / Extended Specialist",
        priceRange: "LKR 6,500 – LKR 12,000",
        duration: "30 – 45 mins",
        description:
          "Complex clinical reviews, second opinions, and multi-document case discussions.",
        includes: [
          "Extended consultation time with senior specialists",
          "Comprehensive review of medical history & records",
          "Structured second-opinion and management notes",
        ],
      },
    ],
  },
  {
    id: "legal",
    name: "Legal Consultations (Lawyers)",
    shortLabel: "Legal",
    subtitle:
      "Confidential online consultations with verified attorneys-at-law for personal, property, family, and business matters.",
    unit: "per consultation",
    summaryRange: "LKR 2,500 – LKR 25,000",
    tiers: [
      {
        code: "Tier 1",
        name: "Initial Legal Consultation",
        priceRange: "LKR 2,500 – LKR 5,000",
        duration: "20 – 30 mins",
        description:
          "General legal guidance, rights and options overview, and initial matter assessment with verified attorneys-at-law.",
        includes: [
          "Private one-to-one video consultation",
          "Clear explanation of legal options & next steps",
          "Secure upload of summary notes or key dates",
        ],
      },
      {
        code: "Tier 2",
        name: "Advisory & Document Review",
        priceRange: "LKR 5,000 – LKR 10,000",
        duration: "30 – 45 mins",
        description:
          "Property, family, contract, or civil consultations including review of shared documents.",
        includes: [
          "Focused discussion with an experienced lawyer",
          "In-session review of agreements or case documents",
          "Written summary of consultation takeaways",
        ],
      },
      {
        code: "Tier 3",
        name: "Commercial / Complex Legal",
        priceRange: "LKR 10,000 – LKR 25,000",
        duration: "45 – 60 mins",
        description:
          "Business, corporate, or specialized legal strategy and comprehensive case review.",
        includes: [
          "Extended strategy session with senior counsel",
          "Multi-document commercial or dispute review",
          "Detailed next-step guidance for complex matters",
        ],
      },
    ],
  },
  {
    id: "counselling",
    name: "Counselling Consultations (Counsellors)",
    shortLabel: "Counselling",
    subtitle:
      "Supportive, private online sessions with verified counsellors for emotional wellbeing, relationships, and life changes.",
    unit: "per consultation",
    summaryRange: "LKR 2,000 – LKR 12,000",
    tiers: [
      {
        code: "Tier 1",
        name: "Individual Support Session",
        priceRange: "LKR 2,000 – LKR 4,000",
        duration: "30 – 45 mins",
        description:
          "Private one-to-one emotional wellbeing, stress, and personal support sessions.",
        includes: [
          "Safe, private one-to-one video consultation",
          "Supportive space at your own pace",
          "In-session messaging & personal reflection notes",
        ],
      },
      {
        code: "Tier 2",
        name: "Specialized Counselling",
        priceRange: "LKR 4,000 – LKR 7,500",
        duration: "45 – 60 mins",
        description:
          "Focused sessions for relationships, life transitions, or structured ongoing care.",
        includes: [
          "Full-length session with a specialized counsellor",
          "Structured guidance for personal or work challenges",
          "Continuity across scheduled follow-up sessions",
        ],
      },
      {
        code: "Tier 3",
        name: "Extended / Couples & Family",
        priceRange: "LKR 7,500 – LKR 12,000",
        duration: "60 – 75 mins",
        description:
          "Longer-format sessions tailored for couples, family discussions, or in-depth support.",
        includes: [
          "Extended session duration for deeper conversations",
          "Guided support for couples or family concerns",
          "Tailored follow-up plan and session notes",
        ],
      },
    ],
  },
  {
    id: "clinics",
    name: "Online Group Clinics & Workshops",
    shortLabel: "Online clinics",
    subtitle:
      "Live group educational clinics and interactive Q&A sessions hosted by verified professionals.",
    unit: "per seat",
    summaryRange: "LKR 500 – LKR 6,000",
    tiers: [
      {
        code: "Tier 1",
        name: "Community Awareness Clinic",
        priceRange: "LKR 500 – LKR 1,500",
        duration: "45 – 60 mins",
        description:
          "Interactive educational group sessions and Q&A led by verified professionals.",
        includes: [
          "Reserved seat in a live online group session",
          "Structured presentation & open Q&A segment",
          "Accessible from web or the ConsultCare mobile app",
        ],
      },
      {
        code: "Tier 2",
        name: "Focused Topic Workshop",
        priceRange: "LKR 1,500 – LKR 3,500",
        duration: "60 – 90 mins",
        description:
          "Structured small-group clinics covering specific health, legal, or wellbeing topics.",
        includes: [
          "Topic-focused workshop led by a specialist",
          "Guided group discussion and practical takeaways",
          "Shared clinic summary and resources",
        ],
      },
      {
        code: "Tier 3",
        name: "Intensive Small-Group Clinic",
        priceRange: "LKR 3,500 – LKR 6,000",
        duration: "90 mins+",
        description:
          "Limited-seat specialist clinics with guided discussion and shared resources.",
        includes: [
          "Small-group format with limited seats per clinic",
          "Direct Q&A time with the hosting professional",
          "Comprehensive clinic notes and follow-up materials",
        ],
      },
    ],
  },
];

export const INCLUDED_IN_CONSULTATIONS = [
  "Private, encrypted live video and audio consultation room",
  "Secure in-session messaging during your consultation",
  "Document and report uploads in one organized place",
  "Digital consultation notes and prescriptions where applicable",
];

export const PAYMENT_NOTES = [
  "All consultation and clinic fees are quoted and charged in Sri Lankan Rupees (LKR).",
  "Individual verified professionals set their exact fee within the relevant service tier; the exact LKR total is always displayed before booking confirmation and payment.",
  "No hidden platform surcharges are added at checkout.",
  "Online payments are processed securely through PAYable (Payments.lk). Available refund wallet credit is applied first where eligible.",
  "Cancellations and refund requests follow ConsultCare's Cancellation & refund policy.",
];
