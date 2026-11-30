/**
 * ABOUT US — firm introduction, values, team and how the firm works.
 * Drives the /about page. All people below are placeholders.
 */

export const aboutIntro = {
  eyebrow: "About Us",
  headline: "Our Story",
  lead: "Vidhi Setu was established with the vision of making legal support more accessible, practical and aligned with the evolving needs of businesses.",
  body: [
    "We believe that legal services should not be limited to resolving disputes or addressing problems after they arise. A strong legal foundation is essential for businesses to operate confidently, manage risks and grow sustainably.",
    "Vidhi Setu focuses on preventive legal infrastructure and strategic legal advisory, helping startups, MSMEs and established organisations navigate their legal requirements through structured, business-oriented solutions.",
    "Our work brings together legal expertise, commercial understanding and a practical approach to help businesses make informed decisions at every stage of their journey.",
  ],
};

export const mission = {
  eyebrow: "Our Mission",
  body: "To empower businesses with accessible, proactive and practical legal solutions that strengthen their legal foundations, improve governance, minimise risks and support sustainable growth.",
};

export const vision = {
  eyebrow: "Our Vision",
  body: "To become a trusted legal advisory partner for businesses by making preventive legal management an integral part of business strategy, governance and decision-making.",
};

export type Value = { title: string; body: string };

export const values: Value[] = [
  {
    title: "Integrity & Ethics",
    body: "We uphold professional integrity, confidentiality and ethical standards in every engagement.",
  },
  {
    title: "Precision & Clarity",
    body: "We believe legal advice should be clear, accurate and easy to implement.",
  },
  {
    title: "Client-Centric Approach",
    body: "We understand each client's business objectives and tailor our solutions to their specific requirements.",
  },
  {
    title: "Prevention Before Resolution",
    body: "We focus on identifying legal risks early and building systems that minimise future complications.",
  },
  {
    title: "Accountability & Commitment",
    body: "We value responsibility, transparency and consistent professional support.",
  },
];

export type TeamMember = {
  name: string;
  role: string;
  /** Practice area slugs. */
  focus: string[];
  bio: string;
  /** Initials shown in the portrait placeholder until real photography arrives. */
  initials: string;
  barEnrolment?: string;
};

export const team: TeamMember[] = [
  {
    name: "Adv. Meera Raghunathan",
    role: "Founder & Managing Partner",
    focus: ["corporate-advisory", "startup-legal-advisory", "due-diligence"],
    bio: "Advises founders and boards on structuring, investment and governance. Leads the firm's transaction and diligence practice, and has closed rounds across seed to Series B for technology and consumer businesses.",
    initials: "MR",
    barEnrolment: "Bar Council of Gujarat",
  },
  {
    name: "Adv. Kabir Anand",
    role: "Partner — Disputes",
    focus: ["litigation-support", "arbitration-mediation"],
    bio: "Handles commercial disputes, arbitration and recovery. Known for assessing matters commercially before filing, and for settling more of them than he litigates.",
    initials: "KA",
    barEnrolment: "Bar Council of Maharashtra & Goa",
  },
  {
    name: "Adv. Sanya Deshpande",
    role: "Partner — Regulatory & IP",
    focus: ["compliance-governance", "intellectual-property", "trademark"],
    bio: "Builds compliance frameworks for regulated sectors and manages trademark portfolios and enforcement. Advises healthcare, education and F&B clients on licensing across states.",
    initials: "SD",
    barEnrolment: "Bar Council of Gujarat",
  },
  {
    name: "Adv. Rohan Mehta",
    role: "Principal Associate — Employment",
    focus: ["employment-documentation", "commercial-contracts"],
    bio: "Advises on employment documentation, workplace policy and separations. Leads the firm's POSH advisory and training practice.",
    initials: "RM",
    barEnrolment: "Bar Council of Gujarat",
  },
];

/** "How VidhiSetu works" — the engagement mechanics, shown on /about. */
export const engagementModel = [
  {
    title: "Scoped engagements",
    body: "Defined pieces of work — a contract, a filing, a diligence exercise — quoted as a fixed fee wherever the scope allows it.",
  },
  {
    title: "Ongoing retainers",
    body: "Continuous advisory for businesses that want legal input built into decisions rather than bolted on afterwards.",
  },
  {
    title: "Transaction mandates",
    body: "End-to-end support on fundraises, acquisitions and restructurings, from structuring through to post-closing conditions.",
  },
  {
    title: "Dispute mandates",
    body: "Assessment first, then conduct of proceedings with scheduled reporting and a settlement position kept under review throughout.",
  },
];

/** "Why Choose Vidhi Setu?" — the About page's own version of the why-us band. */
export const aboutWhyUs = {
  eyebrow: "Why Choose Vidhi Setu?",
  headline: "Legal Clarity. Business Confidence. Stronger Foundations.",
  reasons: [
    {
      title: "Preventive Legal Advisory",
      body: "We focus on identifying legal gaps and addressing potential risks before they become business challenges.",
    },
    {
      title: "Business-Oriented Solutions",
      body: "Our recommendations are designed around your business objectives, operational requirements and commercial realities.",
    },
    {
      title: "Comprehensive Legal Support",
      body: "From business formation and contracts to compliance, governance and dispute resolution, we provide support across key stages of the business lifecycle.",
    },
    {
      title: "Structured Legal Management",
      body: "We help businesses organise their legal documentation, contractual obligations and compliance requirements through systematic legal processes.",
    },
    {
      title: "Professional Expertise",
      body: "Our team brings together experience across corporate advisory, litigation, arbitration, contracts and business strategy.",
    },
  ],
  clients: {
    headline: "Who We Work With",
    intro: "We support businesses and organisations at different stages of their journey, including:",
    list: [
      "Startups and Emerging Businesses",
      "Founders and Entrepreneurs",
      "Micro, Small and Medium Enterprises (MSMEs)",
      "Corporate and Established Businesses",
      "Investors and Business Partners",
      "Educational Institutions and Other Organisations",
    ],
  },
  closing: {
    headline: "Let's Build a Stronger Legal Foundation",
    body: "Whether you are starting a business, entering into a commercial arrangement, expanding operations or strengthening your compliance framework, Vidhi Setu can help you approach your legal requirements with greater clarity.",
    tagline: "Ask. Understand. Act. – The Vidhi Setu Way.",
    primary: { label: "Contact Us", href: "/contact" },
    secondary: { label: "Explore Our Services", href: "/practice-areas" },
  },
};
