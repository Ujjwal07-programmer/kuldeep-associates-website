/**
 * =============================================================================
 * CENTRALIZED FIRM DATA — Kuldeep & Associates
 * =============================================================================
 * Edit ANY text, contact number, metric, service detail, founder profile,
 * testimonial, or FAQ here. No component edits are required.
 *
 * Quick Setup Checklist:
 * 1. Drop Kuldeep Gupta's headshot at:  public/images/kuldeep-gupta.jpg
 *    (and confirm `FOUNDER.portraitUrl` below points to it).
 * 2. Replace `CONTACT.email` and optionally wire `CONTACT.emailWebhookUrl`
 *    (e.g., Formspree, EmailJS endpoint, or Google Apps Script Web App URL).
 * 3. Verify all placeholder metrics, timeline milestones, credentials,
 *    and testimonials with real firm figures before publishing.
 * =============================================================================
 */

export type ServiceCategory =
  | 'all'
  | 'corporate_ip'
  | 'taxation_finance'
  | 'licenses_labor';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  flyerLabel: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  iconName:
    | 'Building2'
    | 'FileSpreadsheet'
    | 'Store'
    | 'Calculator'
    | 'ShieldCheck'
    | 'Users'
    | 'UtensilsCrossed'
    | 'Award';
  summary: string;
  overview: string;
  turnaround: string;
  idealFor: string;
  whatsIncluded: string[];
  documentsRequired: string[];
  whatsappPrompt: string;
  featuredSpan?: 'wide' | 'normal';
}

export interface StatMetric {
  id: string;
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
}

export interface TimelineMilestone {
  year: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  highlights: string[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  serviceTag: string;
  rating: number;
  quote: string;
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export const FIRM_INFO = {
  monogram: 'K&A',
  name: 'Kuldeep & Associates',
  legalDescriptor: 'Corporate, Taxation & Industrial Law Advisory',
  pillars: ['Corporate', 'Taxation', 'Industrial Law'] as const,
  tagline: 'Precision in Compliance. Authority in Counsel.',
  cityLine: 'Indirapuram, Ghaziabad — NCR',
  establishedYear: '2016', // Placeholder — update to actual founding year
};

export const CONTACT = {
  phoneDisplay: '+91 99717 59992',
  phoneRaw: '919971759992',
  whatsappNumber: '919971759992',
  defaultWhatsAppMessage:
    'Hello Kuldeep & Associates, I would like to schedule a consultation regarding legal, corporate, or taxation services.',
  email: 'contact@kuldeepassociates.in', // Placeholder — update with firm email
  /**
   * Optional webhook for direct form submission (Formspree / Google Sheets Apps Script).
   * Leave empty ('') to use direct mailto: fallback + instant WhatsApp dispatch.
   */
  formWebhookUrl: '',
  addressLine1: 'RTF - 12, Royal Tower Market,',
  addressLine2: 'Shipra Suncity, Indirapuram,',
  cityStatePin: 'Ghaziabad, Uttar Pradesh - 201014, India',
  fullAddress:
    'RTF - 12, Royal Tower Market, Shipra Suncity, Indirapuram, Ghaziabad - 201014, India',
  officeHours: [
    { day: 'Monday – Saturday', time: '10:00 AM – 7:00 PM IST' },
    { day: 'Sunday', time: 'By Prior Appointment' },
  ],
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Royal+Tower+Market+Shipra+Suncity+Indirapuram+Ghaziabad+201014',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Royal+Tower+Market,+Shipra+Suncity,+Indirapuram,+Ghaziabad,+Uttar+Pradesh+201014&output=embed',
};

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Founder', href: '#founder' },
  { label: 'Process', href: '#process' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
] as const;

export const HERO_CONTENT = {
  eyebrow: 'Indirapuram, Ghaziabad  ·  Delhi NCR',
  headlineLine1: 'Counsel Built for',
  headlineAccent: 'Corporate Clarity',
  headlineLine2: '& Regulatory Strength.',
  subheadline:
    'Comprehensive representation across Corporate Law, Taxation, and Industrial Compliance — guiding founders, SMEs, and established enterprises from incorporation through statutory governance.',
  primaryCta: 'Consult on WhatsApp',
  secondaryCta: 'Explore Services',
  trustBadgeCount: '500+', // Placeholder — update as needed
  trustBadgeLabel: 'Businesses & Founders Advised',
};

/**
 * Editable Metrics Bar — placeholder figures clearly marked for quick updating.
 */
export const STATS_METRICS: StatMetric[] = [
  {
    id: 'clients',
    value: 500,
    suffix: '+',
    label: 'Active Clients',
    sublabel: 'Startups, SMEs & Enterprises',
  },
  {
    id: 'experience',
    value: 10,
    suffix: '+',
    label: 'Years Experience',
    sublabel: 'Corporate & Tax Advisory',
  },
  {
    id: 'filings',
    value: 1500,
    suffix: '+',
    label: 'Filings Completed',
    sublabel: 'ROC, GST, ITR & Statutory',
  },
  {
    id: 'retention',
    value: 98,
    suffix: '%',
    label: 'Client Retention',
    sublabel: 'Long-Term Compliance Partners',
  },
];

export const SERVICE_CATEGORIES: {
  id: ServiceCategory;
  label: string;
}[] = [
  { id: 'all', label: 'All Services' },
  { id: 'corporate_ip', label: 'Corporate & IP' },
  { id: 'taxation_finance', label: 'Taxation & Finance' },
  { id: 'licenses_labor', label: 'Licenses & Labor' },
];

/**
 * Exact 8 services from the Kuldeep & Associates brand flyer.
 */
export const SERVICES: ServiceItem[] = [
  {
    id: 'company-firm-roc',
    number: '01',
    title: 'Company / Firm Registration & ROC Compliance',
    shortTitle: 'Company Registration & ROC',
    flyerLabel: 'COMPANY / FIRM REGN. / ROC',
    category: 'corporate_ip',
    categoryLabel: 'Corporate & IP',
    iconName: 'Building2',
    summary:
      'Private Limited, LLP, OPC, and Partnership incorporation with end-to-end annual MCA & ROC governance.',
    overview:
      'Choosing the right legal entity is the cornerstone of sustainable business growth. We handle name reservation, constitutional drafting (MOA/AOA/LLP Agreement), MCA incorporation filings, DIN/DSC issuance, and ongoing annual ROC compliance so your leadership team stays focused on execution.',
    turnaround: '7–12 Business Days (Incorporation)',
    idealFor: 'Startups, Founders, Family Businesses & Growing Enterprises',
    whatsIncluded: [
      'Private Limited (Pvt Ltd), LLP, OPC & Partnership Firm registration',
      'Digital Signature Certificates (DSC) & Director Identification Numbers (DIN)',
      'MOA, AOA, LLP Agreement, and Share Certificate drafting',
      'Annual ROC filings (AOC-4, MGT-7, Form 8 & Form 11) and DIR-3 KYC',
      'Director changes, registered office shifting & authorized capital alterations',
    ],
    documentsRequired: [
      'PAN & Aadhaar Card of all Directors / Partners',
      'Passport-size photographs & active email / mobile number',
      'Address proof of Directors (Bank statement / Utility bill)',
      'Registered office proof (Rent agreement, NOC & latest electricity bill)',
    ],
    whatsappPrompt:
      'Hello Kuldeep & Associates, I need assistance with Company / Firm Registration or ROC Compliance.',
    featuredSpan: 'wide',
  },
  {
    id: 'gst-registration-return',
    number: '02',
    title: 'GST Registration & Return Filing',
    shortTitle: 'GST Registration & Returns',
    flyerLabel: 'GST REGISTRATION & RETURN',
    category: 'taxation_finance',
    categoryLabel: 'Taxation & Finance',
    iconName: 'FileSpreadsheet',
    summary:
      'Seamless GST registration, timely monthly/quarterly returns, ITC reconciliation, audits, and notice handling.',
    overview:
      'Stay fully protected from late fees, input tax credit mismatches, and departmental scrutiny. Our taxation desk manages every stage of GST — from first-time registration and LUT filing to GSTR-1, GSTR-3B, annual reconciliation (GSTR-9/9C), and formal notice representation.',
    turnaround: '3–7 Business Days (Registration)',
    idealFor: 'Traders, Manufacturers, E-Commerce Sellers & Service Providers',
    whatsIncluded: [
      'New GST registration, amendments, cancellation & revocation support',
      'Monthly / Quarterly GSTR-1, GSTR-3B, CMP-08 & QRMP filings',
      'GSTR-2B input tax credit reconciliation & vendor mismatch tracking',
      'Annual return filing (GSTR-9 / 9C) & e-invoicing / LUT compliance',
      'Drafting replies to GST department notices, audits & assessments',
    ],
    documentsRequired: [
      'PAN & Aadhaar of Proprietor / Partners / Directors',
      'Business incorporation certificate or Partnership Deed',
      'Business bank account cancelled cheque / statement',
      'Electricity bill, rent agreement & owner NOC for business premises',
    ],
    whatsappPrompt:
      'Hello Kuldeep & Associates, I would like to consult regarding GST Registration / Return Filing.',
    featuredSpan: 'wide',
  },
  {
    id: 'msme-shop-estb',
    number: '03',
    title: 'MSME / Shop & Establishment Registration',
    shortTitle: 'MSME / Shop & Estb.',
    flyerLabel: 'MSME / SHOP & ESTB.',
    category: 'licenses_labor',
    categoryLabel: 'Licenses & Labor',
    iconName: 'Store',
    summary:
      'Udyam MSME registration and state Shop & Establishment licensing unlocking subsidies, tender access & compliance.',
    overview:
      'Formalize your operating premises under state labour legislation and unlock priority lending, government tenders, and MSME delayed-payment protections under the MSMED Act. We process Udyam certificates and Shop & Establishment registrations swiftly with accurate NIC classification.',
    turnaround: '2–5 Business Days',
    idealFor: 'Retailers, Offices, Consultants, Workshops & Small Manufacturers',
    whatsIncluded: [
      'Udyam (MSME) Registration & NIC code mapping',
      'State Shop & Establishment Act registration (UP & Delhi NCR)',
      'License amendments, renewals & employee strength updates',
      'Advisory on MSME benefits, collateral-free credit & Samadhaan portal',
    ],
    documentsRequired: [
      'Aadhaar & PAN Card of applicant / business entity',
      'GST registration (if applicable) & bank account details',
      'Premises ownership / lease proof & signboard photograph',
      'Brief nature of business activity and employee count',
    ],
    whatsappPrompt:
      'Hello Kuldeep & Associates, I need help with MSME (Udyam) or Shop & Establishment Registration.',
  },
  {
    id: 'itr-tds',
    number: '04',
    title: 'Income Tax Return (ITR) & TDS',
    shortTitle: 'ITR & TDS Compliance',
    flyerLabel: 'INCOME TAX RETURN / TDS',
    category: 'taxation_finance',
    categoryLabel: 'Taxation & Finance',
    iconName: 'Calculator',
    summary:
      'Strategic tax planning, individual & corporate ITR filing, quarterly TDS compliance, and scrutiny support.',
    overview:
      'Beyond filing accurate returns before statutory deadlines, we help individuals, professionals, and companies optimize their tax position lawfully under Indian Income Tax rules. From capital gains calculations to Form 24Q/26Q TDS returns and defective notice replies, every filing is reviewed for precision.',
    turnaround: '2–5 Business Days (Per Filing)',
    idealFor: 'Salaried Executives, Professionals, LLPs, Companies & NRIs',
    whatsIncluded: [
      'ITR-1 to ITR-7 preparation and e-filing for individuals & corporates',
      'Advance tax computation, tax-saving regime comparison & capital gains advisory',
      'Quarterly TDS return filing (24Q, 26Q, 27Q) & Form 16 / 16A generation',
      'Lower deduction certificates & TDS default / TRACES demand resolution',
      'Income tax notice responses & rectification filings (Section 139/143/154)',
    ],
    documentsRequired: [
      'PAN, Aadhaar & active Income Tax e-filing portal access',
      'Form 16 / 16A, AIS, TIS & Form 26AS summaries',
      'Bank statements, loan interest & investment proofs (80C/80D/NPS)',
      'Profit & Loss statement, Balance Sheet & books of accounts (for business)',
    ],
    whatsappPrompt:
      'Hello Kuldeep & Associates, I would like to discuss Income Tax Return (ITR) / TDS filing.',
  },
  {
    id: 'pan-tan-pf-esi',
    number: '05',
    title: 'PAN / TAN / PF / ESI',
    shortTitle: 'PAN, TAN, PF & ESI',
    flyerLabel: 'PAN / TAN / PF / ESI',
    category: 'licenses_labor',
    categoryLabel: 'Licenses & Labor',
    iconName: 'ShieldCheck',
    summary:
      'Foundational statutory registrations paired with ongoing EPFO, ESIC, and industrial labor law compliance.',
    overview:
      'Maintain friction-free payroll governance and statutory standing across every stage of workforce expansion. We assist businesses with PAN/TAN applications and corrections alongside full EPF & ESI employer registrations, monthly challans, and industrial labor law audits.',
    turnaround: '3–7 Business Days',
    idealFor: 'Growing Teams, Factories, Staffing Agencies & Industrial Units',
    whatsIncluded: [
      'New PAN & TAN applications, corrections, and entity-name updates',
      'EPFO (PF) & ESIC employer code registrations via Shram Suvidha',
      'Monthly PF & ESI challan preparation, ECR filing & UAN management',
      'Labor law compliance calendar, statutory registers & inspection support',
    ],
    documentsRequired: [
      'Certificate of Incorporation / Firm Registration & PAN of entity',
      'Authorized signatory KYC, digital signature & board resolution',
      'Employee roster with Aadhaar, UAN, bank & salary structure details',
      'Premises address proof & bank cancelled cheque',
    ],
    whatsappPrompt:
      'Hello Kuldeep & Associates, I need assistance with PAN / TAN / PF / ESI registration or compliance.',
  },
  {
    id: 'society-ngo-trust',
    number: '06',
    title: 'Society / NGO / Trust Registration',
    shortTitle: 'Society / NGO / Trust',
    flyerLabel: 'SOCIETY / NGO / TRUST',
    category: 'corporate_ip',
    categoryLabel: 'Corporate & IP',
    iconName: 'Users',
    summary:
      'Complete formation for Trusts, Societies & Section 8 NGOs with 12A, 80G, and CSR governance filings.',
    overview:
      'Building a philanthropic, educational, or community institution requires disciplined constitutional drafting and tax-exemption structuring. We guide trustees and managing committees through Trust Deeds, Society registration, Section 8 companies, Darpan IDs, and 12A/80G tax exemptions.',
    turnaround: '10–25 Business Days (Varies by State)',
    idealFor: 'Foundations, Educational Bodies, Charities & Community Associations',
    whatsIncluded: [
      'Charitable Trust Deed drafting & Sub-Registrar registration',
      'Society Registration under Societies Registration Act, 1860',
      'Section 8 Non-Profit Company incorporation via MCA',
      '12A & 80G registration, renewal & CSR-1 form filing',
      'NGO Darpan registration & ongoing annual compliance',
    ],
    documentsRequired: [
      'KYC (PAN & Aadhaar) of minimum required Trustees / Members',
      'Proposed name, objectives & operational jurisdiction of the NGO',
      'Registered office address proof & landlord NOC',
      'Passport-size photographs & governing body resolution',
    ],
    whatsappPrompt:
      'Hello Kuldeep & Associates, I would like guidance on Society / NGO / Trust Registration.',
  },
  {
    id: 'food-license-fssai',
    number: '07',
    title: 'Food License (FSSAI)',
    shortTitle: 'Food License (FSSAI)',
    flyerLabel: 'FOOD LICENSE',
    category: 'licenses_labor',
    categoryLabel: 'Licenses & Labor',
    iconName: 'UtensilsCrossed',
    summary:
      'Basic, State, and Central FSSAI licensing, renewals, modifications & FoSCoS annual return compliance.',
    overview:
      'Operate restaurants, cloud kitchens, packaged food brands, bakeries, or distribution chains with full Food Safety and Standards Authority of India compliance. We determine the exact license tier based on turnover and activity, prepare supporting blueprints, and handle renewals proactively.',
    turnaround: '7–20 Business Days (Basic / State)',
    idealFor: 'Restaurants, Cloud Kitchens, Cafes, FMCG Brands & Food Distributors',
    whatsIncluded: [
      'FSSAI Basic Registration (turnover up to ₹12 Lakh)',
      'FSSAI State License & Central License applications',
      'License renewals, category additions & address modifications',
      'FoSCoS annual returns (Form D-1) & hygiene compliance guidance',
    ],
    documentsRequired: [
      'PAN & Aadhaar of proprietor / authorized signatory',
      'Business registration proof & kitchen / premises floor plan',
      'List of food product categories & equipment declaration',
      'Water testing report & NOC (for State / Central licenses)',
    ],
    whatsappPrompt:
      'Hello Kuldeep & Associates, I need assistance with a Food License (FSSAI) application or renewal.',
  },
  {
    id: 'trademark-copyright-patent',
    number: '08',
    title: 'Trademark / Copyright / Patent',
    shortTitle: 'Trademark, Copyright & Patent',
    flyerLabel: 'TRADE MARK / COPY RIGHT / PATENT',
    category: 'corporate_ip',
    categoryLabel: 'Corporate & IP',
    iconName: 'Award',
    summary:
      'Comprehensive IP search, filing, objection replies, hearings & protection for brands, works, and inventions.',
    overview:
      'Your brand name, logo, software, creative content, and proprietary inventions are core commercial assets. We conduct thorough prior-art and class availability searches, file trademark, copyright, and patent applications accurately, and represent clients through examination objections and oppositions.',
    turnaround: '1–2 Business Days (TM Application & ™ Usage)',
    idealFor: 'D2C Brands, Tech Startups, Creators, Agencies & Manufacturers',
    whatsIncluded: [
      'Trademark class search, filing (TM-A) & brand portfolio management',
      'Objection replies, show-cause hearings & opposition defense',
      'Copyright registration for logos, software code, literature & artwork',
      'Patent provisional/complete specification coordination & filing support',
      'Trademark renewals, assignments & brand infringement notices',
    ],
    documentsRequired: [
      'Brand logo / wordmark / creative work or invention summary',
      'Applicant PAN, Aadhaar & Entity Incorporation Certificate',
      'MSME / Udyam certificate (for 50% government fee rebate where eligible)',
      'Signed Power of Attorney (Form TM-48) & prior user affidavit if applicable',
    ],
    whatsappPrompt:
      'Hello Kuldeep & Associates, I would like to consult regarding Trademark / Copyright / Patent registration.',
  },
];

export const ABOUT_CONTENT = {
  eyebrow: 'Our Story & Heritage',
  heading: 'Simplifying Indian Regulatory & Tax Law for Ambitious Enterprises',
  lead:
    'Founded in Indirapuram, Ghaziabad, Kuldeep & Associates was established with a singular conviction: businesses deserve responsive, partner-level legal and taxation counsel without bureaucratic friction.',
  paragraphs: [
    'Modern Indian enterprises navigate an evolving matrix of MCA filings, GST reconciliations, income tax mandates, and industrial labor obligations. A single missed deadline or poorly structured registration can stall funding, trigger notices, or interrupt operations.',
    'By integrating Corporate Law, Taxation, and Industrial Compliance under one roof, we replace fragmented consultants with a unified, disciplined advisory team that protects your balance sheet and anticipates statutory milestones before they become emergencies.',
  ],
  values: [
    {
      title: 'Clarity Over Jargon',
      description: 'Actionable advice written in plain commercial language so leadership decides swiftly.',
    },
    {
      title: 'Zero-Surprise Deadlines',
      description: 'Structured compliance calendars across ROC, GST, TDS, PF, and ESI.',
    },
    {
      title: 'Direct Partner Access',
      description: 'Responsive counsel via dedicated phone and WhatsApp channels — never an automated ticket queue.',
    },
  ],
  /** Placeholder milestones — edit years and descriptions to reflect exact firm history. */
  milestones: [
    {
      year: '2016',
      title: 'Practice Established in Indirapuram',
      description:
        'Kuldeep Gupta founded the practice to deliver accessible corporate incorporation and income tax compliance for emerging businesses in Ghaziabad and Delhi NCR.',
    },
    {
      year: '2018',
      title: 'Dedicated GST & Indirect Tax Desk',
      description:
        'Following India’s GST rollout, expanded into full-lifecycle indirect tax registration, monthly return automation, ITC reconciliation, and notice defense.',
    },
    {
      year: '2021',
      title: 'Industrial Law & IP Expansion',
      description:
        'Added end-to-end PF/ESI labor compliance, FSSAI licensing, NGO/Society governance, and Trademark, Copyright & Patent advisory services.',
    },
    {
      year: 'Present',
      title: 'Full-Spectrum Corporate Advisory',
      description:
        'Serving 500+ startups, SMEs, and industrial units across NCR with unified legal, taxation, and statutory compliance retainers.',
    },
  ] as TimelineMilestone[],
};

/**
 * Founder Spotlight — edit bio, credentials, and headshot path here.
 * To add Kuldeep Gupta's photo: place image at `public/images/kuldeep-gupta.jpg`.
 */
export const FOUNDER_PROFILE = {
  eyebrow: 'Principal & Founder',
  name: 'Kuldeep Gupta',
  role: 'Founder & Lead Advisor — Corporate, Taxation & Industrial Law',
  /**
   * Drop Kuldeep Gupta's photo at `public/images/kuldeep-gupta.jpg` and set this
   * to './images/kuldeep-gupta.jpg' so it works on both GitHub Pages and Vercel.
   */
  portraitUrl: '',
  portraitAlt: 'Kuldeep Gupta, Founder of Kuldeep & Associates',
  locationTag: 'Indirapuram, Ghaziabad',
  quote:
    'Sound compliance is not a cost of doing business — it is the architecture that protects your reputation, capital, and long-term freedom to scale.',
  bio: [
    'Kuldeep Gupta leads Kuldeep & Associates with a practical, business-first command of Indian corporate structuring, direct and indirect taxation, and industrial labor legislation. Over the past decade, he has guided founders, SME directors, manufacturers, and non-profit leaders through complex registrations, statutory audits, and regulatory representation.',
    'Known for calm precision and accessible communication, his practice pairs thorough legal interpretation with timely digital execution — ensuring clients across Ghaziabad, Noida, and Delhi NCR always know where their compliance stands.',
  ],
  /** Placeholder badges — customize with exact degrees, bar/institute memberships, etc. */
  qualifications: [
    'Corporate & Commercial Law',
    'Direct & Indirect Taxation',
    'Industrial & Labor Compliance',
    'LL.B. / Commerce Graduate*',
  ],
  qualificationsNote:
    '*Placeholder credential label — update exact degrees & enrollment details in src/data/firmData.ts.',
  experienceHighlights: [
    {
      metric: '10+ Years',
      detail: 'Advising SMEs, startups & industrial units across Delhi NCR',
    },
    {
      metric: '8 Core Practices',
      detail: 'Integrated legal, tax, IP, and labor compliance under one roof',
    },
    {
      metric: 'Notice Defense',
      detail: 'Representation for GST, Income Tax, ROC & labor inquiries',
    },
  ],
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Initial Consultation',
    description:
      'Connect via WhatsApp, call, or an in-office meeting in Indirapuram to discuss your business structure, compliance gaps, or notice requirements.',
    highlights: [
      'Confidential legal & tax assessment',
      'Clear scope, timeline & fee transparency',
    ],
  },
  {
    step: '02',
    title: 'Document & Filing Execution',
    description:
      'Share digital documents securely. Our team drafts deeds, reconciles figures, verifies eligibility, and executes every portal filing accurately.',
    highlights: [
      'Checklist-driven document verification',
      'Real-time WhatsApp status acknowledgements',
    ],
  },
  {
    step: '03',
    title: 'Ongoing Compliance Support',
    description:
      'Receive final certificates, filed returns, and a proactive calendar reminder system so renewals and statutory deadlines are never missed.',
    highlights: [
      'Dedicated ROC, GST, TDS & PF/ESI tracking',
      'Direct year-round advisory access',
    ],
  },
];

/**
 * Realistic sample client testimonials — replace with verified client reviews before launch.
 */
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Rajesh Verma',
    role: 'Director',
    company: 'Verma Precision Engineering',
    serviceTag: 'Company Regn. & ROC',
    rating: 5,
    quote:
      'Kuldeep & Associates handled our Private Limited incorporation and continues to manage all annual ROC filings seamlessly. Their clarity on compliance calendars saved us immense time.',
  },
  {
    id: 't2',
    name: 'Priya Sharma',
    role: 'Founder',
    company: 'Saffron Oven Kitchens',
    serviceTag: 'FSSAI & GST',
    rating: 5,
    quote:
      'Opening two cloud kitchens in Indirapuram meant navigating FSSAI, GST, and Shop & Establishment registrations simultaneously. Everything was filed on schedule with zero stress.',
  },
  {
    id: 't3',
    name: 'Ankit Malhotra',
    role: 'Managing Partner',
    company: 'Malhotra Logistics Solutions',
    serviceTag: 'PF / ESI & Industrial Law',
    rating: 5,
    quote:
      'Managing monthly PF, ESI, and labor documentation across our workforce used to be overwhelming. Kuldeep ji and his team brought structure, accuracy, and prompt WhatsApp updates.',
  },
  {
    id: 't4',
    name: 'Neha Agarwal',
    role: 'Co-Founder',
    company: 'VedaCraft Retail LLP',
    serviceTag: 'Trademark & IP',
    rating: 5,
    quote:
      'They ran a thorough trademark search before our launch, handled class filings swiftly, and helped resolve an examination objection with a crisp, well-reasoned response.',
  },
  {
    id: 't5',
    name: 'Suresh Tiwari',
    role: 'Trustee',
    company: 'Asha Seva Foundation',
    serviceTag: 'NGO / Trust & 12A/80G',
    rating: 5,
    quote:
      'From drafting our Trust Deed to completing 12A and 80G filings, their guidance was patient, ethical, and remarkably organized throughout the approval process.',
  },
  {
    id: 't6',
    name: 'Vikramjit Singh',
    role: 'Proprietor',
    company: 'Apex Auto Components',
    serviceTag: 'ITR, TDS & GST',
    rating: 5,
    quote:
      'We have relied on Kuldeep & Associates for GST reconciliation, quarterly TDS, and income tax planning for years. Having legal and tax counsel under one roof makes every decision easier.',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Incorporation',
    question: 'How long does it take to register a Private Limited Company or LLP?',
    answer:
      'Once all director KYC documents, digital signatures (DSC), and registered office proofs are received, incorporation typically takes 7 to 12 business days depending on MCA name approval and processing queues. LLP formations follow a similar timeframe.',
  },
  {
    id: 'faq-2',
    category: 'GST & Tax',
    question: 'What is the typical turnaround for a new GST registration?',
    answer:
      'A standard GST registration application is filed within 1–2 business days of receiving complete documents. Approval generally takes 3 to 7 business days unless the department requests physical premises verification or additional clarification.',
  },
  {
    id: 'faq-3',
    category: 'Process',
    question: 'Do I need to visit the Indirapuram office physically for filings?',
    answer:
      'No. While we warmly welcome in-person consultations at our Royal Tower Market office in Shipra Suncity, nearly all services — from company incorporation and ITR/TDS to FSSAI and trademark filings — can be completed end-to-end remotely via digital documents and WhatsApp updates.',
  },
  {
    id: 'faq-4',
    category: 'Documents',
    question: 'What basic documents should I keep ready for my first consultation?',
    answer:
      'For most registrations and filings, keep your PAN card, Aadhaar card, passport-size photo, active email/mobile number, bank details, and registered business premises proof (rent agreement, utility bill, and owner NOC) ready. Click any service card above for its exact document checklist.',
  },
  {
    id: 'faq-5',
    category: 'Retainers',
    question: 'Do you offer ongoing monthly compliance retainers for SMEs?',
    answer:
      'Yes. We offer structured monthly and annual retainers covering GST returns, TDS filings, bookkeeping coordination, ROC annual compliance, and PF/ESI labor filings — giving you predictable fees and a single point of accountability.',
  },
  {
    id: 'faq-6',
    category: 'Notices & IP',
    question: 'Can you assist with GST notices, Income Tax scrutiny, or Trademark objections?',
    answer:
      'Yes. Our team regularly drafts formal replies to GST show-cause notices, Income Tax portal inquiries, mismatched credit demands, and Trademark examination reports or oppositions. Contact us with a copy of the notice promptly to stay within response deadlines.',
  },
];

export const DISCLAIMER = {
  heading: 'Legal & Regulatory Disclaimer',
  text:
    'In accordance with the rules of the Bar Council of India and prevailing professional standards, Kuldeep & Associates does not solicit work or advertise legal services. The information presented on this website is solely for general informational purposes and does not constitute legal, tax, or financial advice, nor does accessing this site create an attorney–client relationship. Visitors should seek tailored counsel regarding their specific legal or compliance obligations.',
};

/**
 * Helper to generate a properly encoded WhatsApp deep link.
 */
export function getWhatsAppUrl(message?: string): string {
  const text = encodeURIComponent(message || CONTACT.defaultWhatsAppMessage);
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${text}`;
}
