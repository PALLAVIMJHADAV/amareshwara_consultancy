export type ServiceId =
  | "income-tax"
  | "gst"
  | "accounting"
  | "loans"
  | "insurance"
  | "legal";

export type ServiceItem = {
  id: ServiceId;
  shortTitle: string;
  title: string;
  kicker: string;
  summary: string;
  iconName:
    | "FileText"
    | "Receipt"
    | "Calculator"
    | "Landmark"
    | "ShieldCheck"
    | "Scale";
  offerings: string[];
  whoWeHelp: string[];
  industries: string[];
  documents: string[];
};

export type StatItem = {
  value: string;
  label: string;
  detail: string;
};

export type ProcessStep = {
  step: string;
  title: string;
  description: string;
};

export type FeaturePoint = {
  title: string;
  description: string;
  iconName:
    | "Award"
    | "Clock"
    | "Shield"
    | "Users"
    | "CheckCircle2"
    | "Layers"
    | "FileCheck"
    | "MessageSquare";
};

export const SITE = {
  url:
    process.env.NEXT_PUBLIC_SITE_URL || "https://amareshwaraconsultancy.in",
  brand: {
    name: "Amareshwara Consultancy & Services",
    shortName: "ACS",
    tagline: "Your Trusted Partner for Growth & Compliance",
    pillars: "Tax · Accounting · Legal · Finance",
    motto: "We Simplify Taxes. We Strengthen Businesses. We Build Trust.",
    locationBadge: "Davanagere, Karnataka",
    founder: "Vishwanatha A",
    founderRole: "Chartered Tax Practitioner",
    founderSubtitle: "Authorized Income Tax & GST Practitioner",
    founderInitials: "VA",
    /**
     * Drop Vishwanatha A's original portrait at /public/images/founder.jpg
     * and set this to "/images/founder.jpg" to display his real photo everywhere.
     */
    founderPhoto: null as string | null,
    established: "10+ Years of Experience",
    copyright: "Amareshwara Consultancy & Services",
  },
  contact: {
    phoneDisplay: "+91 89711 80337",
    phoneHref: "tel:+918971180337",
    email: "vishwanatha824@gmail.com",
    emailHref: "mailto:vishwanatha824@gmail.com",
    whatsapp: "https://wa.me/918971180337",
    whatsappMessageUrl:
      "https://wa.me/918971180337?text=Hello%20ACS%2C%20I%20would%20like%20to%20request%20a%20consultation.",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=3434%2FB+1st+Main+6th+Cross+Behind+Gundi+School+MCC+B+Block+Davanagere+577004",
    address: {
      line1: "3434/B, 1st Main, 6th Cross",
      line2: "Behind Gundi School, MCC B Block",
      cityStatePin: "Davanagere - 577004",
      country: "Karnataka, India",
    },
    hours: [
      { label: "Monday – Saturday", value: "9:30 AM – 7:00 PM" },
      { label: "Sunday", value: "By Prior Appointment" },
    ],
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Contact", href: "/contact" },
  ],
  hero: {
    kicker: "Tax · Accounting · Legal · Finance",
    headline: "Your Trusted Partner for Growth & Compliance",
    subheadline:
      "Complete tax, GST, accounting, loan finance, insurance, and legal documentation services under one roof in Davanagere — led by Vishwanatha A, Chartered Tax Practitioner & Authorized Income Tax and GST Practitioner.",
    primaryCta: "Request a Callback",
    secondaryCta: "View Services",
    highlights: [
      "Authorized Income Tax & GST Practitioner",
      "Confidential, accurate & timely filings",
      "Serving Davanagere, Karnataka & NRIs",
    ],
  },
  stats: [
    {
      value: "1000+",
      label: "Happy Clients",
      detail: "Individuals, businesses, firms & families served",
    },
    {
      value: "10+",
      label: "Years of Experience",
      detail: "Hands-on practice in tax, GST, legal & finance",
    },
    {
      value: "100%",
      label: "Client Satisfaction",
      detail: "Accurate filings and clear communication",
    },
    {
      value: "End-to-End",
      label: "Professional Support",
      detail: "Complete solutions under one roof",
    },
  ] satisfies StatItem[],
  founderHighlight: {
    kicker: "Chartered Tax Practitioner",
    name: "Vishwanatha A",
    title: "Authorized Income Tax & GST Practitioner",
    summary:
      "We simplify taxes, strengthen businesses, and build trust. Whether you are a salaried employee, business owner, startup, or NRI, ACS provides accurate filings, notice handling, financial reports, and compliance guidance under one roof.",
    points: [
      "Income Tax & GST notices, assessments & appeals",
      "Bookkeeping, MIS reports & project finance",
      "Direct support by phone, email & WhatsApp",
    ],
  },
  about: {
    kicker: "About ACS",
    headline: "We Simplify Taxes. We Strengthen Businesses. We Build Trust.",
    lead: "Amareshwara Consultancy & Services (ACS) in MCC B Block, Davanagere is led by Vishwanatha A — Chartered Tax Practitioner and Authorized Income Tax & GST Practitioner — offering complete tax, accounting, legal, and finance solutions under one roof.",
    biography: [
      "With over 10 years of practical experience serving 1,000+ happy clients across Davanagere and beyond, Vishwanatha A supports salaried individuals, business owners, professionals, startups, SMEs, firms, companies, and NRIs.",
      "From routine ITR and GSTR-1/3B/9 filings to complex notices, assessments, scrutiny, appeals, tribunal representation, loan project reports, insurance policy reviews, and legal agreements, every client receives personalized, confidential, and timely service.",
      "Our goal is simple: save taxes legally, keep your business compliant and worry-free, strengthen your financial management, and give you lasting peace of mind.",
    ],
    whyChooseUs: [
      {
        title: "Expertise & Experience",
        description: "Over 10 years of practical tax, GST, accounting, legal, and finance advisory.",
        iconName: "Award",
      },
      {
        title: "Timely Service",
        description: "Disciplined filing schedules so statutory returns and renewals stay on time.",
        iconName: "Clock",
      },
      {
        title: "Accurate & Reliable",
        description: "Careful cross-checking against 26AS, AIS, Form 16, and GST records before filing.",
        iconName: "FileCheck",
      },
      {
        title: "Confidential & Secure",
        description: "Private, responsible handling of every client's financial and identity documents.",
        iconName: "Shield",
      },
      {
        title: "Affordable Pricing",
        description: "Clear, fair consultancy fees discussed upfront with no hidden surprises.",
        iconName: "Layers",
      },
      {
        title: "End-to-End Support",
        description: "Complete solutions under one roof — from registration through notices and appeals.",
        iconName: "CheckCircle2",
      },
      {
        title: "Personalized Solutions",
        description: "Guidance tailored to your income, business structure, and compliance stage.",
        iconName: "Users",
      },
      {
        title: "100% Client Satisfaction",
        description: "Dedicated follow-through and responsive communication across phone and WhatsApp.",
        iconName: "MessageSquare",
      },
    ] satisfies FeaturePoint[],
    specialistIn: [
      "Income Tax & GST Notices, Assessments, Appeals & Tribunal Cases",
      "Business Compliance & Statutory Filings",
      "Tax Planning & Wealth Management",
      "Loan Syndication & Project Finance",
      "Insurance Planning & Risk Cover",
      "Legal Advisory & Documentation",
    ],
    clientBenefits: [
      {
        title: "Save Taxes Legally",
        description: "Structured planning across 44AD and Sections 80C to 80U benefits.",
      },
      {
        title: "Stay Compliant & Worry-Free",
        description: "On-time statutory filings and proactive notice, assessment, and renewal support.",
      },
      {
        title: "Better Financial Management",
        description: "Clean books, MIS reports, bank reconciliations, and CMA-ready financials.",
      },
      {
        title: "Growth & Peace of Mind",
        description: "Dependable guidance so you can focus on your career, family, or business.",
      },
    ],
    industriesWeServe: [
      "Trading & Retail",
      "Manufacturing & Industrial",
      "Services & Consultancy",
      "Construction & Real Estate",
      "Healthcare & Pharma",
      "Transport & Logistics",
      "Education",
      "Agriculture & Allied",
      "Startups & E-commerce",
    ],
    documentsWeHandle: [
      "ITR, GST Returns, TDS Returns",
      "Financial Statements & Audit Reports",
      "Loan Project Reports & CMA Data",
      "Legal Agreements & Deeds",
      "Company ROC Filings",
      "All Types of Statutory & Compliance Filings",
    ],
  },
  process: [
    {
      step: "01",
      title: "Understand Your Needs",
      description: "Discuss your tax, GST, loan, insurance, or legal requirement directly with our team.",
    },
    {
      step: "02",
      title: "Analyze & Plan",
      description: "Review records, verify compliance requirements, and outline the clearest path forward.",
    },
    {
      step: "03",
      title: "Implement & Execute",
      description: "Prepare documentation, file accurate returns, or process registrations and applications.",
    },
    {
      step: "04",
      title: "Review & Optimize",
      description: "Double-check reconciliations, tax savings, coverage gaps, and statutory accuracy.",
    },
    {
      step: "05",
      title: "Deliver Results & Support",
      description: "Share confirmations promptly and stay available for follow-ups, notices, and renewals.",
    },
  ] satisfies ProcessStep[],
  services: [
    {
      id: "income-tax",
      shortTitle: "Income Tax",
      title: "Income Tax Services",
      kicker: "Service 01",
      summary:
        "Complete ITR filing, tax planning, TDS/TCS compliance, capital gains, notice handling, and tribunal representation.",
      iconName: "FileText",
      offerings: [
        "ITR Filing (Individual, HUF, Firm, Company)",
        "Tax Planning & Tax Saving Strategies",
        "Notice Handling, Assessments & Scrutiny",
        "TDS, TCS, 26AS, AIS & Form 16 Compliance",
        "Capital Gains · 44AD · 80C to 80U Benefits",
        "Appeals, Revision & Tribunal Representation",
      ],
      whoWeHelp: [
        "Salaried Individuals",
        "Business Owners",
        "Professionals",
        "Firms & Companies",
        "NRIs",
      ],
      industries: [
        "Trading & Retail",
        "Services & Consultancy",
        "Healthcare & Pharma",
        "Education",
        "Agriculture & Allied",
        "Startups & E-commerce",
      ],
      documents: [
        "ITR, GST Returns, TDS Returns",
        "Form 16, 26AS & AIS",
        "Bank Statements & Investment Proofs",
        "Capital Gains & Property Papers",
      ],
    },
    {
      id: "gst",
      shortTitle: "GST Services",
      title: "GST Services",
      kicker: "Service 02",
      summary:
        "GST registration, monthly/quarterly/annual return filing, reconciliation, e-invoicing, e-way bills, notices, and litigation.",
      iconName: "Receipt",
      offerings: [
        "GST Registration & Amendments",
        "GSTR-1, GSTR-3B, GSTR-9 Filing",
        "Monthly / Quarterly GST Compliance",
        "GST Advisory, Reconciliation & Refunds",
        "E-invoicing, E-way Bill & LUT/Bond",
        "GST Notices, Show Cause, Appeals & Litigation",
      ],
      whoWeHelp: [
        "Traders & Retailers",
        "Manufacturers",
        "Service Providers",
        "E-commerce Sellers",
        "Exporters / Importers",
      ],
      industries: [
        "Trading & Retail",
        "Manufacturing & Industrial",
        "Transport & Logistics",
        "Construction & Real Estate",
        "Startups & E-commerce",
      ],
      documents: [
        "ITR, GST Returns, TDS Returns",
        "Sales & Purchase Invoices",
        "Business Address & Bank Proof",
        "All Types of Statutory & Compliance Filings",
      ],
    },
    {
      id: "accounting",
      shortTitle: "Accounting & MIS",
      title: "Accounting & MIS Services",
      kicker: "Service 03",
      summary:
        "Manual, Tally, and Cloud bookkeeping, finalization of accounts, financial statements, MIS reporting, and payroll registers.",
      iconName: "Calculator",
      offerings: [
        "Book Keeping (Manual / Tally / Cloud)",
        "Finalization of Accounts",
        "Financial Statements & MIS Reports",
        "Bank Reconciliation & Expense Control",
        "Payroll Management & Statutory Registers",
      ],
      whoWeHelp: ["Startups", "SMEs", "Firms", "Companies"],
      industries: [
        "Trading & Retail",
        "Manufacturing & Industrial",
        "Services & Consultancy",
        "Healthcare & Pharma",
        "Startups & E-commerce",
      ],
      documents: [
        "Financial Statements & Audit Reports",
        "Sales, Purchase & Expense Registers",
        "Bank Statements & Vouchers",
        "Payroll & Statutory Registers",
      ],
    },
    {
      id: "loans",
      shortTitle: "Loans & Finance",
      title: "Loans & Project Finance",
      kicker: "Service 04",
      summary:
        "Business, MSME, home, personal, vehicle, and LAP loan documentation along with project reports, CMA data, and government scheme guidance.",
      iconName: "Landmark",
      offerings: [
        "Business / MSME Loans",
        "Home, Personal, Vehicle Loans",
        "Mortgage / LAP (Loan Against Property)",
        "Project Reports for Bank Finance",
        "Subsidy & Government Schemes Guidance",
      ],
      whoWeHelp: [
        "Entrepreneurs",
        "Small Businesses",
        "Startups",
        "Individuals",
      ],
      industries: [
        "Manufacturing & Industrial",
        "Construction & Real Estate",
        "Transport & Logistics",
        "Agriculture & Allied",
        "Trading & Retail",
      ],
      documents: [
        "Loan Project Reports & CMA Data",
        "Financial Statements & Audit Reports",
        "ITR, GST Returns & Bank Statements",
        "KYC & Property Documents",
      ],
    },
    {
      id: "insurance",
      shortTitle: "Insurance",
      title: "Insurance Services",
      kicker: "Service 05",
      summary:
        "Life, health, and general insurance coverage plus wealth creation plans, policy reviews, and claim assistance.",
      iconName: "ShieldCheck",
      offerings: [
        "Life Insurance (Term, Endowment, ULIP)",
        "Health Insurance (Individual & Family)",
        "General Insurance (Motor, Fire, Marine)",
        "Investment Plans for Wealth Creation",
        "Claim Assistance & Policy Review",
      ],
      whoWeHelp: ["Families", "Individuals", "Business Owners", "NRIs"],
      industries: [
        "Trading & Retail",
        "Manufacturing & Industrial",
        "Transport & Logistics",
        "Healthcare & Pharma",
        "Services & Consultancy",
      ],
      documents: [
        "KYC & Age / Income Proof",
        "Existing Policy Schedules",
        "Vehicle / Asset Details",
        "Claim Supporting Documents",
      ],
    },
    {
      id: "legal",
      shortTitle: "Legal & Other",
      title: "Legal & Other Services",
      kicker: "Service 06",
      summary:
        "Business and legal documentation, Company/LLP registration, contracts, MOUs, NCLT/labour/consumer/civil matters, and certifications.",
      iconName: "Scale",
      offerings: [
        "Business & Legal Documentation",
        "Company / LLP Registration & Compliance",
        "Contracts, Agreements, MOUs",
        "NCLT, Labour, Consumer & Civil Matters",
        "Professional Consultations & Certifications",
      ],
      whoWeHelp: ["Businesses", "Startups", "Individuals", "Companies"],
      industries: [
        "Construction & Real Estate",
        "Services & Consultancy",
        "Startups & E-commerce",
        "Trading & Retail",
        "Education",
      ],
      documents: [
        "Legal Agreements & Deeds",
        "Company ROC Filings",
        "KYC & Premises Proof",
        "All Types of Statutory & Compliance Filings",
      ],
    },
  ] satisfies ServiceItem[],
  ctaBand: {
    kicker: "Call Us Today",
    headline: "Need Help With Tax, GST, Accounting, Loans or Legal Work?",
    description:
      "Visit our MCC B Block office in Davanagere, call +91 89711 80337, or request a callback.",
    primaryCta: "Request a Callback",
    whatsappCta: "Chat on WhatsApp",
  },
} as const;
